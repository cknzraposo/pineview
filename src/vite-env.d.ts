/// <reference types="vite/client" />

declare module 'virtual:pine-view-content' {
  import type { ContentRegistry } from './content/types';

  const content: ContentRegistry;
  export default content;
}
