// Turns an opening's list of variations into a tree of moves.
//
// Each variation is a list of moves from the start. Variations that begin with
// the same moves share those nodes, and split where the moves differ:
//
//   (start) ─ e4 ─ e5 ─ Nf3 ─ Nc6 ─ Bc4 ─┬─ Bc5 ─ c3 ...   (Giuoco Piano)
//                                         └─ Nf6 ─ Ng5 ... (Two Knights)
//
// The trainer walks down this tree: at the opponent's turn it picks one of the
// children, and at your turn it checks your move against the children.
import { Chess } from 'chess.js';

// Formats a move with its number, e.g. "3. Bc4" or "3... Bc5".
// `ply` counts half-moves from the start: 0 is White's first move.
export function moveLabel(ply, san) {
  const number = Math.floor(ply / 2) + 1;
  return ply % 2 === 0 ? `${number}. ${san}` : `${number}... ${san}`;
}

// A tree node looks like:
//   {
//     san:        the move, e.g. "Nf3" (undefined for the starting position)
//     from, to:   squares, e.g. "g1", "f3"
//     color:      who played this move: "white" or "black"
//     ply:        half-moves played after this move (1 after White's first move)
//     fen:        the position after this move
//     why:        the explanation of the move
//     mistakes:   { [wrong move]: explanation }
//     variations: names of the variations that pass through this node
//     children:   the possible next moves
//   }
export function buildTree(opening) {
  const root = {
    ply: 0,
    fen: new Chess().fen(),
    mistakes: {},
    variations: [],
    children: [],
  };

  for (const variation of opening.variations) {
    const chess = new Chess();
    let node = root;
    node.variations.push(variation.name);

    variation.moves.forEach((entry, i) => {
      let played;
      try {
        played = chess.move(entry.move);
      } catch {
        throw new Error(
          `${opening.name}, "${variation.name}": ${moveLabel(i, entry.move)} is not a legal move.`
        );
      }

      // Reuse the node if an earlier variation already has this move here.
      let child = node.children.find((c) => c.san === played.san);
      if (!child) {
        child = {
          san: played.san,
          from: played.from,
          to: played.to,
          color: played.color === 'w' ? 'white' : 'black',
          ply: i + 1,
          fen: chess.fen(),
          why: entry.why,
          mistakes: {},
          variations: [],
          children: [],
        };
        node.children.push(child);
      }
      // Shared moves only need their explanation written once.
      if (!child.why && entry.why) child.why = entry.why;
      Object.assign(child.mistakes, entry.mistakes);
      child.variations.push(variation.name);

      node = child;
    });
  }

  return root;
}

// Prints the tree as indented text, useful for checking an opening by eye.
export function treeToText(node, indent = '') {
  let text = '';
  for (const child of node.children) {
    const split = node.children.length > 1 ? `  [${child.variations.join(', ')}]` : '';
    text += `${indent}${moveLabel(child.ply - 1, child.san)}${split}\n`;
    text += treeToText(child, node.children.length > 1 ? indent + '  ' : indent);
  }
  return text;
}
