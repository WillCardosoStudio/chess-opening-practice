// Checks every opening file for mistakes. Run it with:  npm run check
//
// Errors (must fix):
//   - an illegal move
//   - a move without a "why" explanation
//   - two variations where YOU would have to play different moves in the same
//     position (you can't know which variation the opponent is going for)
//   - a "mistakes" entry that is illegal, is the book move itself, or isn't
//     written in standard notation
//   - missing or duplicate id / name, or a "side" that isn't white or black
// Warnings (fine, but worth knowing):
//   - an opening with no variations yet (it shows as "coming soon")
//   - a variation that ends on the opponent's move instead of yours
import { Chess } from 'chess.js';
import { openings } from '../src/openings/index.js';
import { buildTree, moveLabel } from '../src/openingTree.js';

const errors = [];
const warnings = [];

// "1. e4 e5 2. Nf3" from a list of moves.
function formatLine(sans) {
  return sans.map((san, ply) => (ply % 2 === 0 ? `${ply / 2 + 1}. ${san}` : san)).join(' ');
}

function checkTree(opening, where, node, path) {
  const yourMoves = node.children.filter((child) => child.color === opening.side);
  if (yourMoves.length > 1) {
    const options = yourMoves
      .map((child) => `${moveLabel(node.ply, child.san)} (${child.variations.join(', ')})`)
      .join(' vs ');
    errors.push(
      `${where}: after ${formatLine(path) || 'the start'}, you would have to play different moves ` +
        `in different variations: ${options}. Pick one, since you can't know which variation the opponent is going for.`
    );
  }

  for (const child of node.children) {
    const label = moveLabel(node.ply, child.san);

    if (!child.why || !child.why.trim()) {
      errors.push(`${where}: ${label} has no "why" explanation.`);
    }

    for (const [wrongMove, text] of Object.entries(child.mistakes)) {
      const chess = new Chess(node.fen);
      let played;
      try {
        played = chess.move(wrongMove);
      } catch {
        errors.push(`${where}: the mistake "${wrongMove}" listed at ${label} is not a legal move there.`);
        continue;
      }
      if (played.san !== wrongMove) {
        errors.push(`${where}: the mistake "${wrongMove}" at ${label} should be written "${played.san}".`);
      }
      if (played.san === child.san) {
        errors.push(`${where}: "${wrongMove}" at ${label} is listed as a mistake, but it's the book move itself.`);
      }
      if (!text || !String(text).trim()) {
        errors.push(`${where}: the mistake "${wrongMove}" at ${label} has no explanation.`);
      }
    }

    if (child.children.length === 0 && child.color !== opening.side) {
      warnings.push(
        `${where}, "${child.variations.join(', ')}": ends on the opponent's move (${label}). ` +
          `It's nicer to end on one of your moves.`
      );
    }

    checkTree(opening, where, child, [...path, child.san]);
  }
}

const seenIds = new Set();

for (const opening of openings) {
  const where = opening.name || opening.id || '(opening without a name)';

  if (!opening.id) errors.push(`${where}: missing "id".`);
  else if (seenIds.has(opening.id)) errors.push(`${where}: the id "${opening.id}" is used by another opening.`);
  seenIds.add(opening.id);

  if (!opening.name) errors.push(`${where}: missing "name".`);
  if (opening.side !== 'white' && opening.side !== 'black') {
    errors.push(`${where}: "side" must be "white" or "black".`);
    continue;
  }

  const variations = opening.variations ?? [];
  if (variations.length === 0) {
    warnings.push(`${where}: no variations yet, so it shows as "coming soon".`);
    continue;
  }

  const seenNames = new Set();
  let usable = true;
  for (const variation of variations) {
    if (!variation.name) errors.push(`${where}: a variation is missing its "name".`);
    else if (seenNames.has(variation.name)) errors.push(`${where}: two variations are called "${variation.name}".`);
    seenNames.add(variation.name);

    if (!variation.moves?.length) {
      errors.push(`${where}, "${variation.name}": has no moves.`);
      usable = false;
      continue;
    }
    // Build each variation on its own, so every illegal move gets reported.
    try {
      buildTree({ ...opening, variations: [variation] });
    } catch (error) {
      errors.push(error.message);
      usable = false;
    }
  }
  if (!usable) continue;

  checkTree(opening, where, buildTree(opening), []);
}

for (const warning of warnings) console.log(`⚠️  ${warning}`);
for (const error of errors) console.log(`❌ ${error}`);

const variationCount = openings.reduce((sum, o) => sum + (o.variations?.length ?? 0), 0);
if (errors.length > 0) {
  console.log(`\n${errors.length} error(s) found. Fix them before practicing.`);
  process.exit(1);
} else {
  console.log(`\n✅ All good: ${openings.length} opening(s), ${variationCount} variation(s) checked.`);
}
