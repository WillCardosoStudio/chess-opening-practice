// Mixed quiz: builds the list of lines to quiz, in a random order.

// Shuffles a list into a random order (Fisher-Yates), returning a new list.
export function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const randomItem = (list) => list[Math.floor(Math.random() * list.length)];

// lines: 'one' = one random variation from each opening, 'all' = every variation.
// Returns [{ opening, variationName, mistakes: null }] in random order.
export function buildMixedRun(openings, lines) {
  const items = [];
  for (const opening of openings) {
    const names = opening.variations.map((v) => v.name);
    for (const variationName of lines === 'all' ? names : [randomItem(names)]) {
      items.push({ opening, variationName, mistakes: null });
    }
  }
  return shuffle(items);
}

// How many lines a mixed quiz would have.
export function countLines(openings, lines) {
  return lines === 'all' ? openings.reduce((sum, o) => sum + o.variations.length, 0) : openings.length;
}
