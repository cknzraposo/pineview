import { access, readdir, readFile } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve, sep } from 'node:path';
import type { Plugin } from 'vite';
import { createContentRegistry, parsePageSource } from './validation';
import { readLibraryContent } from './library-content';

const virtualModuleId = 'virtual:pine-view-content';
const resolvedVirtualModuleId = `\0${virtualModuleId}`;

async function markdownFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return entry.isFile() && extname(entry.name) === '.md' ? [path] : [];
  }));
  return files.flat().sort();
}

export function markdownContentPlugin(): Plugin {
  let root = process.cwd();
  return {
    name: 'pine-view-markdown-content',
    enforce: 'pre',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === virtualModuleId ? resolvedVirtualModuleId : undefined;
    },
    async load(id) {
      if (id !== resolvedVirtualModuleId) return undefined;
      const directory = resolve(root, 'content', 'pages');
      const files = await markdownFiles(directory);
      const pages = [];
      for (const file of files) {
        const source = await readFile(file, 'utf8');
        const page = parsePageSource(relative(root, file), source);
        pages.push(page);
        const references = [...source.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+[^)]*)?\)/g)];
        for (const reference of references) {
          const assetPath = reference[1];
          const publicRoot = resolve(root, 'public');
          const asset = resolve(publicRoot, assetPath);
          if (!asset.startsWith(`${publicRoot}${sep}`)) {
            throw new Error(`Content error in ${relative(root, file)}: image path escapes public/.`);
          }
          try {
            await access(asset);
          } catch (error) {
            if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') {
              throw new Error(`Content error in ${relative(root, file)}: image "${assetPath}" does not exist under public/.`);
            }
            throw error;
          }
        }
      }
      const registry = createContentRegistry(pages);
      readLibraryContent(registry);
      return `export default ${JSON.stringify(registry)};`;
    },
    configureServer(server) {
      server.watcher.add(resolve(root, 'content', 'pages'));
    },
    handleHotUpdate({ file, server }) {
      const changedFile = resolve(file);
      const changedPath = relative(resolve(root, 'content', 'pages'), changedFile);
      if (changedPath && changedPath !== '..' && !changedPath.startsWith(`..${sep}`) && !isAbsolute(changedPath) && extname(changedPath) === '.md') {
        const contentModule = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
        if (contentModule) server.moduleGraph.invalidateModule(contentModule);
        server.ws.send({ type: 'full-reload' });
        return [];
      }
      return undefined;
    },
  };
}
