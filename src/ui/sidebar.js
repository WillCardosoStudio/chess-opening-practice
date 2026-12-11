// The panel on the left: openings grouped by the side you play, each one
// opening up to show its variations.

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

// onSelect(opening, variationName) is called when a variation is clicked.
// variationName is null for "Random variation".
export function renderSidebar(container, openings, onSelect) {
  container.replaceChildren();
  const buttons = [];

  for (const group of GROUPS) {
    const groupOpenings = openings.filter((opening) => opening.side === group.side);
    if (groupOpenings.length === 0) continue;

    container.append(el('h2', 'group-title', group.title));

    for (const opening of groupOpenings) {
      const variations = opening.variations ?? [];

      // No variations yet: show the name, but there's nothing to open.
      if (variations.length === 0) {
        const item = el('div', 'opening opening-empty');
        item.append(el('span', 'opening-name', opening.name), el('span', 'badge', 'coming soon'));
        container.append(item);
        continue;
      }

      const details = el('details', 'opening');
      // Only one opening open at a time: opening this one closes the others.
      details.addEventListener('toggle', () => {
        if (!details.open) return;
        for (const other of container.querySelectorAll('details.opening[open]')) {
          if (other !== details) other.open = false;
        }
      });
      const summary = el('summary');
      summary.append(el('span', 'opening-name', opening.name), el('span', 'badge', String(variations.length)));
      details.append(summary);

      const list = el('ul', 'variation-list');
      const choices = variations.map((v) => ({ label: v.name, variationName: v.name }));
      if (variations.length > 1) choices.unshift({ label: 'Random variation', variationName: null, random: true });

      for (const choice of choices) {
        const button = el('button', choice.random ? 'variation random' : 'variation', choice.label);
        button.type = 'button';
        button.addEventListener('click', () => onSelect(opening, choice.variationName));
        buttons.push({ button, openingId: opening.id, variationName: choice.variationName });
        const item = el('li');
        item.append(button);
        list.append(item);
      }
      details.append(list);
      container.append(details);
    }
  }

  return {
    // Highlights the chosen variation.
    setActive(openingId, variationName) {
      for (const b of buttons) {
        b.button.classList.toggle('active', b.openingId === openingId && b.variationName === variationName);
      }
    },
  };
}
