// Sets up the chessground board (the visual board you click and drag on).
// chess.js (which knows the rules) tells it which moves are legal.
import { Chessground } from 'chessground';
import 'chessground/assets/chessground.base.css';
import 'chessground/assets/chessground.brown.css';
import 'chessground/assets/chessground.cburnett.css';

// Works out every legal move in the current position, in the format
// chessground wants: a Map from a square to the squares that piece can go to.
// e.g. Map { 'e2' => ['e3', 'e4'], 'g1' => ['f3', 'h3'], ... }
export function legalDests(chess) {
  const dests = new Map();
  for (const move of chess.moves({ verbose: true })) {
    if (!dests.has(move.from)) dests.set(move.from, []);
    dests.get(move.from).push(move.to);
  }
  return dests;
}

// Creates the board. Nothing can be moved until showPosition allows it.
//   onUserMove(from, to): called when you move a piece (always a legal move)
export function createBoard(element, { onUserMove }) {
  return Chessground(element, {
    coordinates: true,
    movable: {
      free: false, // only allow the moves we list in `dests`
      color: undefined,
      dests: new Map(),
      showDests: true, // show dots on the squares a piece can move to
      events: { after: onUserMove },
    },
    draggable: { showGhost: true },
    highlight: { lastMove: true, check: true },
  });
}

// Updates the board to match chess.js.
// Setting the full position (FEN) takes care of special moves like castling
// (the rook moves too), en passant (the captured pawn disappears) and promotion.
//   movableColor: 'white' or 'black' to let that side move, undefined to lock the board
export function showPosition(board, chess, { lastMove, movableColor, orientation } = {}) {
  board.set({
    fen: chess.fen(),
    turnColor: chess.turn() === 'w' ? 'white' : 'black',
    check: chess.inCheck(),
    lastMove: lastMove ? [lastMove.from, lastMove.to] : undefined,
    ...(orientation && { orientation }),
    movable: {
      color: movableColor,
      dests: movableColor ? legalDests(chess) : new Map(),
    },
  });
}
