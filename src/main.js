// Starts the app.
import './style.css';
import { Chess } from 'chess.js';
import { createBoard } from './board.js';

document.getElementById('not-loaded')?.remove();

const chess = new Chess();

createBoard(document.getElementById('board'), chess, {
  onMove: (move) => console.log('Played', move.san),
});
