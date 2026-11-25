export function slugifyHeading(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'section';
}

type MarkdownNode = {
  type: string;
  value?: string;
  children?: MarkdownNode[];
  data?: { hProperties?: Record<string, unknown> };
};

function textContent(node: MarkdownNode): string {
  return node.value ?? node.children?.map(textContent).join('') ?? '';
}

export function addHeadingIds() {
  return (tree: MarkdownNode) => {
    const counts = new Map<string, number>();
    const visit = (node: MarkdownNode) => {
      if (node.type === 'heading') {
        const base = slugifyHeading(textContent(node));
        const count = counts.get(base) ?? 0;
        counts.set(base, count + 1);
        node.data = {
          ...node.data,
          hProperties: {
            ...node.data?.hProperties,
            id: count === 0 ? base : `${base}-${count}`,
          },
        };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
