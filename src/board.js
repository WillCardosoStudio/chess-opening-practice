// Sets up the chessground board (the visual board you click and drag on)
// and connects it to chess.js, which knows the rules of chess.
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

function turnColor(chess) {
  return chess.turn() === 'w' ? 'white' : 'black';
}

// Creates a board that only allows legal moves.
//   element:      the HTML element to draw the board in
//   chess:        a chess.js game that tracks the position
//   onMove(move): called after each legal move, with chess.js's move details
export function createBoard(element, chess, { onMove = () => {} } = {}) {
  const board = Chessground(element, {
    coordinates: true,
    fen: chess.fen(),
    turnColor: turnColor(chess),
    movable: {
      free: false, // only allow the moves we list in `dests`
      color: turnColor(chess),
      dests: legalDests(chess),
      showDests: true, // show dots on the squares a piece can move to
      events: {
        after: (from, to) => {
          // Always promote to a queen for now (it practically never comes up in openings).
          const move = chess.move({ from, to, promotion: 'q' });
          syncBoard(board, chess, move);
          onMove(move);
        },
      },
    },
    draggable: { showGhost: true },
    highlight: { lastMove: true, check: true },
  });
  return board;
}

// Updates the board to match chess.js after a move.
// Setting the full position (FEN) takes care of special moves like castling
// (the rook moves too), en passant (the captured pawn disappears) and promotion.
export function syncBoard(board, chess, lastMove) {
  const color = turnColor(chess);
  board.set({
    fen: chess.fen(),
    turnColor: color,
    check: chess.inCheck(),
    lastMove: lastMove ? [lastMove.from, lastMove.to] : undefined,
    movable: { color, dests: legalDests(chess) },
  });
}
