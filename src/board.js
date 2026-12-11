// Sets up the chessground board (the visual board you click and drag on).
import { Chessground } from 'chessground';
import 'chessground/assets/chessground.base.css';
import 'chessground/assets/chessground.brown.css';
import 'chessground/assets/chessground.cburnett.css';

export function createBoard(element, config = {}) {
  return Chessground(element, {
    coordinates: true,
    ...config,
  });
}
