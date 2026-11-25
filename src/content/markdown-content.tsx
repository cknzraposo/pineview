import type { ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import type { PageContent } from './types';
import { addHeadingIds } from './anchors';

function createComponents(): Components {
  function heading(Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
    return function MarkdownHeading({ children, id }: { children?: ReactNode; id?: string }) {
      return <Tag id={id} tabIndex={-1}>{children}</Tag>;
    };
  }

  return {
    h1: heading('h2'),
    h2: heading('h2'),
    h3: heading('h3'),
    h4: heading('h4'),
    h5: heading('h5'),
    h6: heading('h6'),
    a({ href, children }) {
      const isHeadingAnchor = href?.startsWith('#') && !href.startsWith('#/');
      const headingId = href?.slice(1) ?? '';
      return <a href={href} onClick={isHeadingAnchor ? (event) => {
        event.preventDefault();
        const target = document.getElementById(headingId);
        if (!target) throw new Error(`Markdown heading anchor "${href}" was not found.`);
        target.focus();
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        });
      } : undefined}>{children}</a>;
    },
    img({ src, alt }) {
      if (!src?.startsWith('content-assets/')) {
        throw new Error(`Markdown images must be stored under public/content-assets/: "${src ?? ''}"`);
      }
      return <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt ?? ''} loading="lazy" />;
    },
  };
}

export function MarkdownContent({ page, className = '' }: { page: PageContent; className?: string }) {
  return <article className={`markdown-body ${className}`}>
    <ReactMarkdown skipHtml remarkPlugins={[addHeadingIds]} components={createComponents()}>{page.body}</ReactMarkdown>
  </article>;
}
