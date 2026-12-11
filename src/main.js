// Starts the app and connects the pieces: the opening panel on the left,
// the board, and the panel next to the board.
//
// Modes:
//   Learn:      step through a variation move by move, with explanations.
//   Quiz:       the computer plays the opponent's moves and you have to find
//               yours (the practice logic lives in trainer.js).
//   Mixed quiz: quiz several openings one after another, with results at the end.
import './style.css';
import { Chess } from 'chess.js';
import { createBoard, showPosition } from './board.js';
import { openings } from './openings/index.js';
import { buildTree, moveLabel } from './openingTree.js';
import { Trainer, variationLine } from './trainer.js';
import { buildMixedRun, shuffle } from './mixedQuiz.js';
import { renderSidebar } from './ui/sidebar.js';
import { renderPanel } from './ui/panel.js';
import { renderMixedSetup } from './ui/mixedSetup.js';
import { closeMenu, openMenu } from './ui/menu.js';
import { SOUND_STYLES, getSoundStyle, isSoundOn, playMoveSound, setSoundOn, setSoundStyle } from './sound.js';

document.getElementById('not-loaded')?.remove();

const OPPONENT_DELAY_MS = 600; // pause before the opponent replies in a quiz

const titleEl = document.getElementById('title');
const subtitleEl = document.getElementById('subtitle');
const panelEl = document.getElementById('panel');
const openingListEl = document.getElementById('opening-list');
const modeButtons = document.querySelectorAll('.mode-toggle button');
const mixedButton = document.getElementById('mixed-quiz-button');

const board = createBoard(document.getElementById('board'), { onUserMove: handleUserMove });
const sidebar = renderSidebar(openingListEl, openings, (opening, variationName) =>
  start(opening, variationName)
);

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Stops whatever is running (a quiz waiting to play the opponent's move, etc.).
function stopEverything() {
  clearTimeout(quiz?.timer);
  quiz = null;
  learn = null;
  mixed = null;
  current = null;
  mixedButton.classList.remove('active');
  sidebar.setActive(null, null);
}

// ---------- Mode switch ----------

let mode = localStorage.getItem('mode') === 'quiz' ? 'quiz' : 'learn';
let current = null; // { opening, variationName } being shown; variationName is null for random

function showModeButtons() {
  for (const button of modeButtons) {
    button.classList.toggle('active', button.dataset.mode === mode);
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  openingListEl.classList.toggle('learn-mode', mode === 'learn');
}

function setMode(newMode) {
  mode = newMode;
  localStorage.setItem('mode', mode);
  showModeButtons();

  // Switching to Learn during a Mixed quiz: learn the current line instead.
  if (mixed && mode === 'learn') {
    const item = mixed.items[mixed.index];
    start(item.opening, item.variationName);
    return;
  }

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
  stopEverything();
  closeMenu();
  current = { opening, variationName };
  sidebar.setActive(opening.id, variationName);
  titleEl.textContent = opening.name;
  if (mode === 'learn') {
    startLearn(opening, variationName);
  } else {
    // For a random variation, don't say which one until the end.
    const name = variationName ?? 'Random variation';
    subtitleEl.textContent = `${name} · Quiz · You play ${capitalize(opening.side)}`;
    startQuiz(opening, variationName);
  }
}

function showWelcome() {
  titleEl.textContent = 'Choose an opening';
  subtitleEl.textContent = '';
  showPosition(board, new Chess());
  renderPanel(panelEl, {
    status: 'Pick an opening',
    actions: [{ label: 'Choose an opening', onClick: openMenu, phoneOnly: true }],
    detail:
      'Open an opening in the list (the ☰ menu on a phone) and click a variation. In Learn mode you step through the moves with ' +
      'explanations. In Quiz mode you play the moves yourself and get corrected. ' +
      'Mixed quiz tests you on several openings in a row.',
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
  const newIndex = Math.max(0, Math.min(index, learn.line.length));
  if (newIndex === learn.index + 1) playMoveSound(learn.line[newIndex - 1].san);
  learn.index = newIndex;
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
  } else if (opening.description) {
    feedback = { kind: 'info', title: `About the ${opening.name}`, paragraphs: [opening.description] };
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

// ---------- Quiz (used by both Quiz mode and Mixed quiz) ----------

let quiz = null; // { trainer, chess, lastMove, feedback, timer }

// variationName null = pick one at random
function startQuiz(opening, variationName) {
  const names = opening.variations.map((v) => v.name);
  const chosen = variationName ?? names[Math.floor(Math.random() * names.length)];
  quiz = {
    trainer: new Trainer(opening, chosen),
    chess: new Chess(),
    lastMove: null,
    feedback: null,
    timer: null,
  };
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
    playMoveSound(node.san);
    nextQuizTurn();
  }, OPPONENT_DELAY_MS);
}

function handleUserMove(from, to) {
  if (!quiz?.trainer.isUserTurn) return;
  const { trainer, chess } = quiz;

  const hadWrongTries = trainer.wrongTries > 0;
  const move = chess.move({ from, to, promotion: 'q' }); // always promote to a queen
  playMoveSound(move.san);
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
  const m = trainer.mistakes;
  const detail = m === 0 ? 'No mistakes. Well done!' : `${plural(m, 'mistake')}.`;

  if (mixed) return finishMixedLine(detail);

  subtitleEl.textContent = `${trainer.variationName} · Quiz · You play ${capitalize(trainer.userColor)}`;
  const { opening, variationName } = current;
  renderPanel(panelEl, {
    status: 'Line complete!',
    detail,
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

// ---------- Mixed quiz ----------

let mixed = null; // { items: [{ opening, variationName, mistakes }], index }

function loadMixedSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('mixedSettings'));
    if (saved?.selectedIds && saved?.lines) return saved;
  } catch {}
  return { selectedIds: openings.map((o) => o.id), lines: 'one' };
}

function showMixedSetup() {
  stopEverything();
  closeMenu();
  mixedButton.classList.add('active');
  titleEl.textContent = 'Mixed quiz';
  subtitleEl.textContent = 'Several openings in a row';
  showPosition(board, new Chess(), { orientation: 'white' });
  renderMixedSetup(panelEl, openings, loadMixedSettings(), (settings) => {
    localStorage.setItem('mixedSettings', JSON.stringify(settings));
    const chosen = openings.filter((o) => settings.selectedIds.includes(o.id));
    startMixed(buildMixedRun(chosen, settings.lines));
  });
}

mixedButton.addEventListener('click', showMixedSetup);

function startMixed(items) {
  stopEverything();
  mixedButton.classList.add('active');
  // The Mixed quiz is always a quiz; show the switch as Quiz without restarting anything.
  mode = 'quiz';
  showModeButtons();
  mixed = { items, index: 0 };
  playMixedItem();
}

function mixedSubtitle(item, showVariation) {
  const { items, index } = mixed;
  const parts = [`Mixed quiz ${index + 1} of ${items.length}`];
  if (showVariation) parts.push(item.variationName);
  parts.push(`You play ${capitalize(item.opening.side)}`);
  return parts.join(' · ');
}

function playMixedItem() {
  clearTimeout(quiz?.timer);
  const item = mixed.items[mixed.index];
  titleEl.textContent = item.opening.name;
  // The opening is shown (you need it to know what to play), the variation isn't.
  subtitleEl.textContent = mixedSubtitle(item, false);
  startQuiz(item.opening, item.variationName);
}

function finishMixedLine(detail) {
  const item = mixed.items[mixed.index];
  item.mistakes = quiz.trainer.mistakes;
  subtitleEl.textContent = mixedSubtitle(item, true);
  const last = mixed.index === mixed.items.length - 1;
  renderPanel(panelEl, {
    status: 'Line complete!',
    detail,
    feedback: quiz.feedback,
    moves: quizMoves(),
    actions: [
      last
        ? { label: 'See results', onClick: showMixedResults }
        : {
            label: 'Next opening →',
            onClick: () => {
              mixed.index++;
              playMixedItem();
            },
          },
    ],
  });
}

function showMixedResults() {
  const { items } = mixed;
  const perfect = items.filter((item) => item.mistakes === 0).length;
  const total = items.reduce((sum, item) => sum + item.mistakes, 0);
  const missed = items.filter((item) => item.mistakes > 0);

  titleEl.textContent = 'Mixed quiz results';
  subtitleEl.textContent = '';
  const actions = [];
  if (missed.length) {
    actions.push({
      label: `Retry ${plural(missed.length, 'line')} with mistakes`,
      onClick: () =>
        startMixed(shuffle(missed.map((item) => ({ ...item, mistakes: null })))),
    });
  }
  actions.push({ label: 'New mixed quiz', onClick: showMixedSetup });

  renderPanel(panelEl, {
    status: perfect === items.length ? 'Perfect score!' : `${perfect} of ${items.length} lines without mistakes`,
    detail: `${plural(total, 'mistake')} in total.`,
    feedback: {
      kind: 'info',
      title: 'Your lines',
      paragraphs: items.map(
        (item) =>
          `${item.mistakes === 0 ? '✓' : '✗'}  ${item.opening.name}: ${item.variationName}` +
          (item.mistakes ? ` (${plural(item.mistakes, 'mistake')})` : '')
      ),
    },
    actions,
  });
}

// ---------- Settings ----------

const soundSetting = document.getElementById('sound-setting');
const soundStyleSetting = document.getElementById('sound-style-setting');

for (const [name, style] of Object.entries(SOUND_STYLES)) {
  soundStyleSetting.append(new Option(style.label, name, false, name === getSoundStyle()));
}
soundSetting.checked = isSoundOn();
soundStyleSetting.disabled = !isSoundOn();

soundSetting.addEventListener('change', () => {
  setSoundOn(soundSetting.checked);
  soundStyleSetting.disabled = !soundSetting.checked;
  if (soundSetting.checked) playMoveSound('e4'); // a sample, so you hear what it sounds like
});
soundStyleSetting.addEventListener('change', () => {
  setSoundStyle(soundStyleSetting.value);
  playMoveSound('e4'); // a sample of the new style
});

// ---------- Start ----------

showModeButtons();
showWelcome();
