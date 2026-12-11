// The practice logic for one variation: whose turn it is, which move is
// expected next, and whether your move was right. It knows nothing about the
// board or the page, which keeps it simple and easy to test.
import { buildTree } from './openingTree.js';

// The moves of one variation, as tree nodes from the first move to the last.
// Tree nodes are used (rather than the raw list) because a move shared by
// several variations has its explanation written in only one of them.
export function variationLine(tree, variationName) {
  const line = [];
  let node = tree;
  for (;;) {
    const next = node.children.find((child) => child.variations.includes(variationName));
    if (!next) return line;
    line.push(next);
    node = next;
  }
}

export class Trainer {
  constructor(opening, variationName) {
    this.opening = opening;
    this.variationName = variationName;
    this.userColor = opening.side;
    this.line = variationLine(buildTree(opening), variationName);
    this.index = 0; // how many moves of the line have been played
    this.mistakes = 0; // wrong tries in the whole line
    this.wrongTries = 0; // wrong tries on the current move
  }

  // The book move that should be played next (a tree node).
  get expected() {
    return this.line[this.index];
  }

  get done() {
    return this.index >= this.line.length;
  }

  get isUserTurn() {
    return !this.done && this.expected.color === this.userColor;
  }

  // Checks your move (in standard notation, e.g. "Nf3").
  // Returns { correct: true, node } or
  //         { correct: false, mistake, hint, wrongTries }
  //   mistake: the explanation written for this specific wrong move, if any
  //   hint:    the idea behind the book move
  checkUserMove(san) {
    const expected = this.expected;
    if (san === expected.san) {
      this.index++;
      this.wrongTries = 0;
      return { correct: true, node: expected };
    }
    this.mistakes++;
    this.wrongTries++;
    return {
      correct: false,
      mistake: expected.mistakes[san] ?? null,
      hint: expected.why,
      wrongTries: this.wrongTries,
    };
  }

  // Plays the opponent's book move and returns it (a tree node).
  playOpponentMove() {
    const node = this.expected;
    this.index++;
    return node;
  }
}
