// The list of all openings in the app.
// To add an opening: create a file in this folder (copy italian-game.js as a
// starting point), then import it here and add it to the list.
import italianGame from './italian-game.js';

export const openings = [italianGame];

export function getOpening(id) {
  return openings.find((opening) => opening.id === id);
}
