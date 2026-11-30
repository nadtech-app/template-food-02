import React from 'react';
export type ContentNode = string | { tag: string; attrs: Record<string, string>; children: ContentNode[] };
export function renderToReact(input: unknown): React.ReactNode {
  if (!Array.isArray(input)) return null;
  return input.map((node: ContentNode, i: number) => {
    if (typeof node === 'string') return node;
    const { tag, attrs, children } = node;
    const safe: Record<string, string> = { ...attrs };
    if (safe.href?.startsWith('javascript:')) delete safe.href;
    if (safe.src?.startsWith('javascript:')) delete safe.src;
    if (['img', 'br', 'hr', 'source'].includes(tag)) return React.createElement(tag, { ...safe, key: i });
    return React.createElement(tag, { ...safe, key: i }, renderToReact(children));
  });
}
