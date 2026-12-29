// Shared by the popup and the right-click command.
export const SPEED = 230;  // words a minute, until somebody changes it

// Also works for languages without spaces between words, such as Chinese.
export function countWords(text) {
  let count = 0;
  for (const part of new Intl.Segmenter(undefined, {granularity: 'word'}).segment(text)) if (part.isWordLike) count++;
  return count;
}
