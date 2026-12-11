// Starts the app and connects the pieces: the opening panel on the left,
// the board, and the panel next to the board.
//
// Two modes:
//   Learn: step through a variation move by move, with explanations.
//   Quiz:  the computer plays the opponent's moves and you have to find yours
//          (the practice logic lives in trainer.js).
import './style.css';
import { Chess } from 'chess.js';
import { createBoard, showPosition } from './board.js';
import { openings } from './openings/index.js';
import { buildTree, moveLabel } from './openingTree.js';
import { Trainer, variationLine } from './trainer.js';
import { renderSidebar } from './ui/sidebar.js';
import { renderPanel } from './ui/panel.js';

document.getElementById('not-loaded')?.remove();

const OPPONENT_DELAY_MS = 600; // pause before the opponent replies in a quiz

const titleEl = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const panelEl = document.getElementById('panel');
const openingListEl = document.getElementById('opening-list');
const modeButtons = document.querySelectorAll('.mode-toggle button');

const board = createBoard(document.getElementById('board'), { onUserMove: handleUserMove });
const sidebar = renderSidebar(openingListEl, openings, (opening, variationName) =>
  start(opening, variationName)
);

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

// ---------- Mode switch ----------

let mode = localStorage.getItem('mode') === 'quiz' ? 'quiz' : 'learn';
let current = null; // { opening, variationName } being shown; variationName is null for random

function setMode(newMode) {
  mode = newMode;
  localStorage.setItem('mode', mode);
  for (const button of modeButtons) {
    button.classList.toggle('active', button.dataset.mode === mode);
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  openingListEl.classList.toggle('learn-mode', mode === 'learn');

  // Restart what's on screen in the new mode. "Random" doesn't exist in
  // Learn mode, so learn the variation the quiz picked instead.
  if (current) {
    let { opening, variationName } = current;
    if (mode === 'learn' && variationName === null) variationName = quiz?.trainer.variationName;
    start(opening, variationName ?? opening.variations[0].name);
  }
}

for (const button of modeButtons) {
  button.addEventListener('click', () => setMode(button.dataset.mode));
}

function start(opening, variationName) {
  clearTimeout(quiz?.timer);
  quiz = null;
  learn = null;
  current = { opening, variationName };
  sidebar.setActive(opening.id, variationName);
  titleEl.textContent = opening.name;
  if (mode === 'learn') startLearn(opening, variationName);
  else startQuiz(opening, variationName);
}

function showWelcome() {
  titleEl.textContent = 'Choose an opening';
  subtitleEl.textContent = '';
  showPosition(board, new Chess());
  renderPanel(panelEl, {
    status: 'Pick an opening on the left',
    detail:
      'Open an opening and click a variation. In Learn mode you step through the moves with ' +
      'explanations. In Quiz mode you play the moves yourself and get corrected.',
  });
}

// ---------- Learn mode ----------

let learn = null; // { opening, line, index }; index = moves shown so far (0 = start position)

function startLearn(opening, variationName) {
  learn = { opening, line: variationLine(buildTree(opening), variationName), index: 0 };
  subtitleEl.textContent = `${variationName} · Learn · You play ${capitalize(opening.side)}`;
  showPosition(board, new Chess(), { orientation: opening.side });
  showLearnStep();
}

function goToStep(index) {
  if (!learn) return;
  learn.index = Math.max(0, Math.min(index, learn.line.length));
  showLearnStep();
}

function showLearnStep() {
  const { opening, line, index } = learn;
  const node = line[index - 1]; // the move just played (undefined at the start)
  const chess = new Chess(node?.fen);
  showPosition(board, chess, { lastMove: node });

  let feedback;
  if (node) {
    const yours = node.color === opening.side;
    const paragraphs = [node.why];
    if (yours) {
      for (const [wrongMove, text] of Object.entries(node.mistakes)) {
        paragraphs.push(`Not ${wrongMove}: ${text}`);
      }
    }
    feedback = {
      kind: 'info',
      title: `${moveLabel(node.ply - 1, node.san)}  ·  ${yours ? 'your move' : 'opponent'}`,
      paragraphs,
    };
  }

  const atEnd = index === line.length;
  const actions = [
    { label: '← Previous', onClick: () => goToStep(index - 1), disabled: index === 0 },
    { label: 'Next →', onClick: () => goToStep(index + 1), disabled: atEnd },
  ];
  if (atEnd) actions.push({ label: 'Quiz me on this line', onClick: () => setMode('quiz') });

  renderPanel(panelEl, {
    status: index === 0 ? 'Starting position' : atEnd ? 'End of the line' : `Move ${index} of ${line.length}`,
    detail: index === 0 ? 'Press Next (or the → key) to see the first move.' : undefined,
    feedback,
    actions,
    moves: { list: line.map((n) => n.san), current: index - 1, onSelect: (i) => goToStep(i + 1) },
  });
}

// Arrow keys step through the moves in Learn mode.
document.addEventListener('keydown', (event) => {
  if (!learn) return;
  if (event.key === 'ArrowRight') goToStep(learn.index + 1);
  if (event.key === 'ArrowLeft') goToStep(learn.index - 1);
});

// ---------- Quiz mode ----------

let quiz = null; // { trainer, chess, lastMove, feedback, timer, random }

function startQuiz(opening, variationName) {
  const names = opening.variations.map((v) => v.name);
  const chosen = variationName ?? names[Math.floor(Math.random() * names.length)];
  quiz = {
    trainer: new Trainer(opening, chosen),
    chess: new Chess(),
    lastMove: null,
    feedback: null,
    timer: null,
    random: variationName === null,
  };
  // For a random variation, don't say which one until the end.
  subtitleEl.textContent = `${variationName ?? 'Random variation'} · Quiz · You play ${capitalize(opening.side)}`;
  showPosition(board, quiz.chess, { orientation: opening.side });
  nextQuizTurn();
}

function quizMoves() {
  const list = quiz.chess.history();
  return { list, current: list.length - 1 };
}

function nextQuizTurn() {
  const { trainer, chess, lastMove, feedback } = quiz;
  if (trainer.done) return finishQuiz();

  if (trainer.isUserTurn) {
    showPosition(board, chess, { lastMove, movableColor: trainer.userColor });
    renderPanel(panelEl, { status: 'Your move', feedback, moves: quizMoves() });
    return;
  }

  showPosition(board, chess, { lastMove });
  renderPanel(panelEl, { status: "Opponent's move…", feedback, moves: quizMoves() });
  quiz.timer = setTimeout(() => {
    const node = trainer.playOpponentMove();
    quiz.lastMove = chess.move(node.san);
    nextQuizTurn();
  }, OPPONENT_DELAY_MS);
}

function handleUserMove(from, to) {
  if (!quiz?.trainer.isUserTurn) return;
  const { trainer, chess } = quiz;

  const hadWrongTries = trainer.wrongTries > 0;
  const move = chess.move({ from, to, promotion: 'q' }); // always promote to a queen
  const label = moveLabel(chess.history().length - 1, move.san);
  const result = trainer.checkUserMove(move.san);

  if (result.correct) {
    quiz.lastMove = move;
    // After a wrong try, explain the right move once you find it.
    quiz.feedback = hadWrongTries
      ? { kind: 'correct', title: `Correct: ${label}`, paragraphs: [result.node.why] }
      : null;
  } else {
    chess.undo(); // take the move back
    quiz.feedback = {
      kind: 'wrong',
      title: `${label} isn't the book move. Try again.`,
      paragraphs: [result.mistake, `Hint: ${result.hint}`].filter(Boolean),
    };
  }
  nextQuizTurn();
}

function finishQuiz() {
  const { trainer, chess, lastMove, feedback } = quiz;
  showPosition(board, chess, { lastMove });
  subtitleEl.textContent = `${trainer.variationName} · Quiz · You play ${capitalize(trainer.userColor)}`;
  const m = trainer.mistakes;
  const { opening, variationName } = current;
  renderPanel(panelEl, {
    status: 'Line complete!',
    detail: m === 0 ? 'No mistakes. Well done!' : `${m} mistake${m === 1 ? '' : 's'}.`,
    feedback,
    moves: quizMoves(),
    actions: [
      { label: 'Practice again', onClick: () => start(opening, variationName) },
      {
        label: 'Learn this line',
        onClick: () => {
          current = { opening, variationName: trainer.variationName };
          setMode('learn');
        },
      },
    ],
  });
}

// ---------- Start ----------

setMode(mode);
showWelcome();
