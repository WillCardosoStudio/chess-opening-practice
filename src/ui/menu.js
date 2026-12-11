// The slide-out openings menu on tablets and phones (the ☰ button).
// On a computer the openings list is always visible, and this does nothing.

const layout = document.getElementById('layout');
const menuButton = document.getElementById('menu-button');

export function openMenu() {
  layout.classList.add('menu-open');
  menuButton.setAttribute('aria-expanded', 'true');
}

export function closeMenu() {
  layout.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () =>
  layout.classList.contains('menu-open') ? closeMenu() : openMenu()
);
document.getElementById('backdrop').addEventListener('click', closeMenu);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
