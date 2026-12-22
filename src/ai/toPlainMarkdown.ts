/**
 * The cheat sheet at src/pages/ai.md without what only the page needs: its
 * front matter, and the MDX imports and components outside code blocks. Used
 * for /llms-full.txt and the "Copy page as Markdown" button, so both give the
 * same text.
 */
export const toPlainMarkdown = (source: string): string => {
  let inCode = false;
  return (
    source
      .replace(/^---\n[\s\S]*?\n---\n/, "")
      .split("\n")
      .filter((line) => {
        if (/^\s*(```|~~~)/.test(line)) inCode = !inCode;
        if (inCode) return true;
        return (
          !/^import\s.+from\s.+;?\s*$/.test(line) &&
          !/^<[A-Z]\w*[^>]*\/>\s*$/.test(line)
        );
      })
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n"
  );
};
