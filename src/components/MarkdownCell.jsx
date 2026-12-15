/**
 * MarkdownCell.jsx
 * Renders a markdown cell as read-only instructions (story, objective, hints).
 * Licensed under CC BY-NC-SA 4.0.
 */

import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

/**
 * @param {{ source: string }} props Markdown source text.
 */
export default function MarkdownCell({ source }) {
  const html = useMemo(
    () =>
      DOMPurify.sanitize(marked.parse(source, { async: false }), {
        ADD_TAGS: ['img'],
        ALLOWED_URI_REGEXP:
          /^(?:(?:https?|mailto|tel):|data:image\/(?:png|jpe?g|gif|webp);base64,|[^a-z]|[a-z+.-]+(?:[^a-z+.:-]|$))/i,
      }),
    [source]
  );
  return <div className="markdown-cell" dangerouslySetInnerHTML={{ __html: html }} />;
}
