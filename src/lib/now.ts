/** Bullet lines of now.md as plain text (links and emphasis marks removed). */
export function nowItems(body: string): string[] {
  return body
    .split('\n')
    .map((line) => line.match(/^\s*[-*]\s+(.*\S)\s*$/)?.[1])
    .filter((text): text is string => Boolean(text))
    .map((text) =>
      text
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[*_`]/g, '')
        .trim(),
    );
}
