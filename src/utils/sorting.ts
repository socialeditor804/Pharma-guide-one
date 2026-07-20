/**
 * Automatically and intelligently sorts an array of chapters/documents based on their titles.
 * 
 * Sorting Rules:
 * 1. If a chapter title starts with a number (e.g. 1, 2, 10, 100), display all numeric chapters first in true numeric order, not text order.
 *    Example: 1, 2, 10, 100, 101...
 * 2. If a chapter title starts with an alphabet (A-Z), display them after the numeric chapters in alphabetical order.
 *    Example: A, B, C, D...
 * 3. Ignore case while sorting (A = a).
 * 4. Special characters or spaces before the title should not affect sorting.
 */
export function sortChapters<T>(
  items: T[],
  titleExtractor: (item: T) => string
): T[] {
  if (!items || items.length === 0) return [];

  return [...items].sort((a, b) => {
    const cleanTitle = (title: string): string => {
      const trimmed = (title || "").trim();
      // Match from the first alphanumeric character (letter or number)
      const match = trimmed.match(/[a-zA-Z0-9].*/);
      return match ? match[0] : trimmed;
    };

    const cleanA = cleanTitle(titleExtractor(a));
    const cleanB = cleanTitle(titleExtractor(b));

    // Extract leading numbers
    const numRegex = /^(\d+)/;
    const matchA = cleanA.match(numRegex);
    const matchB = cleanB.match(numRegex);

    const isNumA = !!matchA;
    const isNumB = !!matchB;

    if (isNumA && isNumB) {
      // Both start with a number - compare numerically
      const valA = parseInt(matchA![1], 10);
      const valB = parseInt(matchB![1], 10);
      if (valA !== valB) {
        return valA - valB;
      }
      // If numbers are identical, compare alphabetically
      return cleanA.toLowerCase().localeCompare(cleanB.toLowerCase());
    } else if (isNumA) {
      // Numeric chapters come first
      return -1;
    } else if (isNumB) {
      // Numeric chapters come first
      return 1;
    } else {
      // Both start with an alphabet - compare alphabetically ignoring case
      return cleanA.toLowerCase().localeCompare(cleanB.toLowerCase());
    }
  });
}
