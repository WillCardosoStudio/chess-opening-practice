// The Mixed quiz setup: choose which openings to include, then start.
import { countLines } from '../mixedQuiz.js';

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

const GROUPS = [
  { side: 'white', title: 'You play White' },
  { side: 'black', title: 'You play Black' },
];

// settings: { selectedIds: [opening ids], lines: 'one' | 'all' }
// onStart(settings) is called with the chosen settings.
export function renderMixedSetup(container, openings, settings, onStart) {
  const available = openings.filter((o) => o.variations?.length);
  const selected = new Set(settings.selectedIds.filter((id) => available.some((o) => o.id === id)));
  let lines = settings.lines;

  container.replaceChildren();
  container.append(el('p', 'status', 'Mixed quiz'));
  container.append(
    el('p', 'detail', 'Pick the openings to include. You get them one after another, in a random order.')
  );

  const startButton = el('button', 'action');
  startButton.type = 'button';
  const checkboxes = [];

  function update() {
    const chosen = available.filter((o) => selected.has(o.id));
    const n = countLines(chosen, lines);
    startButton.textContent = n ? `Start (${n} line${n === 1 ? '' : 's'})` : 'Start';
    startButton.disabled = n === 0;
    for (const { box, id } of checkboxes) box.checked = selected.has(id);
  }

  // Quick select buttons
  const quick = el('div', 'quick-select');
  for (const [label, pick] of [
    ['All', () => available],
    ['White', () => available.filter((o) => o.side === 'white')],
    ['Black', () => available.filter((o) => o.side === 'black')],
    ['None', () => []],
  ]) {
    const button = el('button', 'chip', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      selected.clear();
      for (const o of pick()) selected.add(o.id);
      update();
    });
    quick.append(button);
  }
  container.append(quick);

  // One checkbox per opening, grouped by side
  for (const group of GROUPS) {
    const groupOpenings = available.filter((o) => o.side === group.side);
    if (!groupOpenings.length) continue;
    container.append(el('p', 'setup-group-title', group.title));
    for (const opening of groupOpenings) {
      const label = el('label', 'check');
      const box = el('input');
      box.type = 'checkbox';
      box.addEventListener('change', () => {
        if (box.checked) selected.add(opening.id);
        else selected.delete(opening.id);
        update();
      });
      checkboxes.push({ box, id: opening.id });
      label.append(box, el('span', null, opening.name), el('span', 'badge', String(opening.variations.length)));
      container.append(label);
    }
  }

  // Which lines
  container.append(el('p', 'setup-group-title', 'Lines'));
  for (const [value, text] of [
    ['one', 'One random variation per opening'],
    ['all', 'Every variation'],
  ]) {
    const label = el('label', 'check');
    const radio = el('input');
    radio.type = 'radio';
    radio.name = 'mixed-lines';
    radio.checked = lines === value;
    radio.addEventListener('change', () => {
      lines = value;
      update();
    });
    label.append(radio, el('span', null, text));
    container.append(label);
  }

  startButton.addEventListener('click', () => onStart({ selectedIds: [...selected], lines }));
  const row = el('div', 'actions');
  row.append(startButton);
  container.append(row);

  update();
}
