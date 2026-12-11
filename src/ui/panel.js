// The panel next to the board: whose turn it is, feedback and explanations,
// the move list, and buttons like "Next" or "Practice again".

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// status:   big line at the top, e.g. "Your move"
// detail:   smaller line under it (optional)
// feedback: { kind: 'wrong' | 'correct' | 'info', title, paragraphs: [text, ...] } (optional)
// moves:    { list: ['e4', 'e5', ...], current: index of the highlighted move or -1,
//             onSelect(index) (optional: makes the moves clickable) } (optional)
// actions:  [{ label, onClick, disabled, phoneOnly }] buttons (optional)
//           phoneOnly: only shown when the openings list is hidden behind ☰
//
// Order on screen: status, buttons, detail, feedback, move list.
export function renderPanel(container, { status, detail, feedback, moves, actions = [] }) {
  container.replaceChildren();
  container.append(el('p', 'status', status));

  // Buttons go near the top, so they stay in the same place however long
  // the explanation below them is.
  if (actions.length) {
    const row = el('div', 'actions');
    for (const action of actions) {
      const button = el('button', 'action', action.label);
      button.type = 'button';
      button.disabled = Boolean(action.disabled);
      if (action.phoneOnly) button.classList.add('phone-only'); // hidden on a computer
      button.addEventListener('click', action.onClick);
      row.append(button);
    }
    container.append(row);
  }

  if (detail) container.append(el('p', 'detail', detail));

  if (feedback) {
    const box = el('div', `feedback feedback-${feedback.kind}`);
    box.append(el('p', 'feedback-title', feedback.title));
    for (const text of feedback.paragraphs) box.append(el('p', null, text));
    container.append(box);
  }

  if (moves && moves.list.length) container.append(renderMoveList(moves));
}

// The moves in pairs: "1. e4 e5  2. Nf3 Nc6 ..."
function renderMoveList({ list, current, onSelect }) {
  const wrapper = el('ol', 'move-list');
  for (let ply = 0; ply < list.length; ply += 2) {
    const row = el('li');
    row.append(el('span', 'move-number', `${ply / 2 + 1}.`));
    for (const i of [ply, ply + 1]) {
      if (i >= list.length) break;
      const move = el(onSelect ? 'button' : 'span', 'move', list[i]);
      if (onSelect) {
        move.type = 'button';
        move.addEventListener('click', () => onSelect(i));
      }
      if (i === current) move.classList.add('current');
      row.append(move);
    }
    wrapper.append(row);
  }
  return wrapper;
}
