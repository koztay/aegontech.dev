/**
 * Blog posts arrive as Markdown, HTML, or HTML with Markdown images inside
 * paragraphs. Markdown inside an HTML block is not parsed, so lift those
 * images out into their own block.
 */
export function normalizePostContent(content: string): string {
  return content.replace(
    /<p>\s*(!\[[^\]]*\]\([^)\s]+\))\s*<\/p>/g,
    "\n\n$1\n\n"
  );
}
