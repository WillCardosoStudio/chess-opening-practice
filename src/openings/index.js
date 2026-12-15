// The list of all openings in the app, in the order they appear in the panel.
// To add an opening: create a file in this folder (copy one of the others as a
// starting point), then import it here and add it to the list.
// Run `npm run check` afterwards to catch mistakes.
import italianGame from './italian-game.js';
import ruyLopez from './ruy-lopez.js';
import queensGambit from './queens-gambit.js';
import londonSystem from './london-system.js';
import sicilianDefense from './sicilian-defense.js';
import frenchDefense from './french-defense.js';
import caroKannDefense from './caro-kann-defense.js';
import scandinavianDefense from './scandinavian-defense.js';
import queensGambitDeclined from './queens-gambit-declined.js';

export const openings = [
  // You play White
  italianGame,
  ruyLopez,
  queensGambit,
  londonSystem,
  // You play Black
  sicilianDefense,
  frenchDefense,
  caroKannDefense,
  scandinavianDefense,
  queensGambitDeclined,
];

export function getOpening(id) {
  return openings.find((opening) => opening.id === id);
}
