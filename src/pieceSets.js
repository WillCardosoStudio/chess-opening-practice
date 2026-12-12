// The piece designs you can choose between in Settings.
//
// "Classic" comes with chessground. The others are SVG files in src/pieces/
// (who drew them, and their licences: public/piece-credits.txt).
//
// fit: how the pieces are drawn on large / medium / small boards (computer,
// tablet, phone), as [size, top], both as a share of one square. Every design
// has its own shape, so each has its own numbers, chosen so that no piece ever
// touches the board's numbers and letters. `npm run test:browser` checks this.
const SETS = [
  { id: 'classic', name: 'Classic', fit: [[0.95, -0.02], [0.86, 0.03], [0.82, 0.05]] },
  { id: 'merida', name: 'Merida', fit: [[0.83, 0.05], [0.76, 0.08], [0.72, 0.1]] },
  { id: 'chessnut', name: 'Chessnut', fit: [[1, -0.08], [0.98, -0.08], [0.97, -0.08]] },
  { id: 'mpchess', name: 'MPChess', fit: [[1, 0.02], [0.91, 0.06], [0.86, 0.08]] },
  { id: 'celtic', name: 'Celtic', fit: [[0.85, 0.06], [0.77, 0.09], [0.73, 0.1]] },
  { id: 'fantasy', name: 'Fantasy', fit: [[0.91, -0.02], [0.87, -0.02], [0.85, -0.02]] },
];

const FILES = import.meta.glob('./pieces/*/*.svg', { eager: true, query: '?url', import: 'default' });
const COLORS = { w: 'white', b: 'black' };
const ROLES = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
const BOARD_SIZES = ['large', 'medium', 'small'];

// Sets the CSS variables that style.css uses to draw the pieces.
function applySet(element, set) {
  for (const [c, color] of Object.entries(COLORS)) {
    for (const [r, role] of Object.entries(ROLES)) {
      const file = FILES[`./pieces/${set.id}/${c}${r}.svg`];
      const name = `--${color}-${role}`;
      // No file (Classic): style.css falls back to chessground's own pieces.
      if (file) element.style.setProperty(name, `url("${new URL(file, document.baseURI).href}")`);
      else element.style.removeProperty(name);
    }
  }
  set.fit.forEach(([size, top], i) => {
    element.style.setProperty(`--piece-size-${BOARD_SIZES[i]}`, size);
    element.style.setProperty(`--piece-top-${BOARD_SIZES[i]}`, top);
  });
  element.classList.toggle('custom-pieces', set.id !== 'classic');
}

// Fills `container` with one button per design and applies the saved choice.
export function setUpPieceSets(container, boardElement) {
  const saved = localStorage.getItem('pieces');
  const current = SETS.find((set) => set.id === saved) ?? SETS[0];
  applySet(boardElement, current);

  for (const set of SETS) {
    const label = document.createElement('label');
    label.className = 'piece-set';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'pieces';
    input.value = set.id;
    input.checked = set === current;
    input.addEventListener('change', () => {
      localStorage.setItem('pieces', set.id);
      applySet(boardElement, set);
    });

    // A preview: two knights. "cg-wrap" lets chessground's CSS draw Classic.
    const preview = document.createElement('span');
    preview.className = 'piece-preview cg-wrap';
    for (const color of ['white', 'black']) {
      const piece = document.createElement('piece');
      piece.className = `${color} knight`;
      preview.append(piece);
    }
    applySet(preview, set);

    const name = document.createElement('span');
    name.textContent = set.name;
    label.append(input, preview, name);
    container.append(label);
  }
}
