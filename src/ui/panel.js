// The panel next to the board: whose turn it is, feedback on your moves,
// and buttons like "Practice again".

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// status:   big line at the top, e.g. "Your move"
// detail:   smaller line under it (optional)
// feedback: { kind: 'wrong' | 'correct', title, paragraphs: [text, ...] } (optional)
// actions:  [{ label, onClick }] buttons (optional)
export function renderPanel(container, { status, detail, feedback, actions = [] }) {
  container.replaceChildren();
  container.append(el('p', 'status', status));
  if (detail) container.append(el('p', 'detail', detail));

  if (feedback) {
    const box = el('div', `feedback feedback-${feedback.kind}`);
    box.append(el('p', 'feedback-title', feedback.title));
    for (const text of feedback.paragraphs) box.append(el('p', null, text));
    container.append(box);
  }

  if (actions.length) {
    const row = el('div', 'actions');
    for (const action of actions) {
      const button = el('button', 'action', action.label);
      button.type = 'button';
      button.addEventListener('click', action.onClick);
      row.append(button);
    }
    container.append(row);
  }
}
