// Starts the app and connects the pieces: the opening panel on the left,
// the board, the practice logic (trainer.js) and the panel next to the board.
import './style.css';
import { Chess } from 'chess.js';
import { createBoard, showPosition } from './board.js';
import { openings } from './openings/index.js';
import { moveLabel } from './openingTree.js';
import { Trainer } from './trainer.js';
import { renderSidebar } from './ui/sidebar.js';
import { renderPanel } from './ui/panel.js';

document.getElementById('not-loaded')?.remove();

const OPPONENT_DELAY_MS = 600; // pause before the opponent replies

const titleEl = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const panelEl = document.getElementById('panel');

const board = createBoard(document.getElementById('board'), { onUserMove: handleUserMove });
const sidebar = renderSidebar(document.getElementById('opening-list'), openings, startPractice);

// The current practice session.
let chess = new Chess();
let trainer = null;
let selection = null; // { opening, variationName }; variationName is null for random
let lastMove = null;
let feedback = null;
let opponentTimer = null;

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

function showWelcome() {
  titleEl.textContent = 'Choose an opening';
  subtitleEl.textContent = '';
  showPosition(board, chess);
  renderPanel(panelEl, {
    status: 'Pick an opening on the left',
    detail: 'Open an opening and click a variation to start practicing it.',
  });
}

function startPractice(opening, variationName) {
  clearTimeout(opponentTimer);

  const names = opening.variations.map((v) => v.name);
  const chosen = variationName ?? names[Math.floor(Math.random() * names.length)];

  selection = { opening, variationName };
  trainer = new Trainer(opening, chosen);
  chess = new Chess();
  lastMove = null;
  feedback = null;

  sidebar.setActive(opening.id, variationName);
  titleEl.textContent = opening.name;
  // For a random variation, don't say which one until the end.
  subtitleEl.textContent = `${variationName ?? 'Random variation'} · You play ${capitalize(trainer.userColor)}`;

  showPosition(board, chess, { orientation: trainer.userColor });
  nextTurn();
}

function nextTurn() {
  if (trainer.done) return finish();

  if (trainer.isUserTurn) {
    showPosition(board, chess, { lastMove, movableColor: trainer.userColor });
    renderPanel(panelEl, { status: 'Your move', feedback });
    return;
  }

  showPosition(board, chess, { lastMove });
  renderPanel(panelEl, { status: "Opponent's move…", feedback });
  opponentTimer = setTimeout(() => {
    const node = trainer.playOpponentMove();
    lastMove = chess.move(node.san);
    nextTurn();
  }, OPPONENT_DELAY_MS);
}

function handleUserMove(from, to) {
  if (!trainer?.isUserTurn) return;

  const hadWrongTries = trainer.wrongTries > 0;
  const move = chess.move({ from, to, promotion: 'q' }); // always promote to a queen
  const label = moveLabel(chess.history().length - 1, move.san);
  const result = trainer.checkUserMove(move.san);

  if (result.correct) {
    lastMove = move;
    // After a wrong try, explain the right move once you find it.
    feedback = hadWrongTries
      ? { kind: 'correct', title: `Correct: ${label}`, paragraphs: [result.node.why] }
      : null;
  } else {
    chess.undo(); // take the move back
    feedback = {
      kind: 'wrong',
      title: `${label} isn't the book move. Try again.`,
      paragraphs: [result.mistake, `Hint: ${result.hint}`].filter(Boolean),
    };
  }
  nextTurn();
}

function finish() {
  showPosition(board, chess, { lastMove });
  subtitleEl.textContent = `${trainer.variationName} · You play ${capitalize(trainer.userColor)}`;
  const m = trainer.mistakes;
  renderPanel(panelEl, {
    status: 'Line complete!',
    detail: m === 0 ? 'No mistakes. Well done!' : `${m} mistake${m === 1 ? '' : 's'}.`,
    feedback,
    actions: [
      { label: 'Practice again', onClick: () => startPractice(selection.opening, selection.variationName) },
    ],
  });
}

showWelcome();
