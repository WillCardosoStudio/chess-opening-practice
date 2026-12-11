# Chess Opening Practice: Plan

## Goal

A website for memorizing chess openings. You pick an opening, the computer plays the book moves for the other side, and you have to answer with the correct book moves. If you play a wrong move, the board takes it back, explains why the book move is better, and you try again.

Memorize first, then understand: every move comes with a short explanation of the idea behind it.

## How it works

- **The opponent always plays book moves.** If an opening has several variations, the opponent picks one of them at random (or you can choose one), so you have to know all of them.
- **Only legal moves are allowed.** The board won't let you make an illegal move, and it shows you where a selected piece can go.
- **Wrong (but legal) move:** the piece goes back to where it was and you see:
  - a specific explanation of why your move is worse, if one has been written for it
  - otherwise, the general reason the book move is played
  - Then you retry.
- **End of a line:** you see a "Line complete" message with how many mistakes you made, and you can practice the same line again, try another variation, or go back to the menu.
- **No game playing.** Practice stops at the end of the book line.

## Features

### First version
1. **Opening panel** on the left: openings grouped by the side you play (White or Black). Clicking an opening opens a dropdown with its variations (plus "Random variation"). Openings without variations yet show as "coming soon". Clicking a variation resets the board on the right and starts practice.
2. **Learn | Quiz switch** at the top of the left panel (remembered between visits):
   - **Learn mode:** step through a variation with Previous / Next (or the arrow keys). Every move shows its explanation, and your moves also show common mistakes to avoid. The move list is clickable to jump around.
   - **Quiz mode:** the computer plays the opponent's book moves and you have to find yours (see "How it works" above). Works with one variation or "Random variation".
3. **Mixed quiz:** pick several openings (or all of them) and quiz them one after another. At the end you get a score: lines completed without mistakes, and total mistakes.
4. **Explanations** for every move: shown in Learn mode, and when you get a move wrong in Quiz mode.
5. **Move list** next to the board.
6. **Layout that fits any screen:**
   - Computer: openings list on the left, the board as big as fits in the middle, and a fixed-size panel on the right.
   - Tablet: the openings list becomes a slide-out ☰ menu; board and panel side by side.
   - Phone: ☰ menu, full-width board, panel underneath. Moves can be played by tapping.

### Later
- Practice any opening from **either side**, e.g. playing the Italian as Black. The data format already supports this.
- **Progress tracking** saved in the browser: which lines you know well and which you keep getting wrong.
- **Spaced repetition:** the quiz gives you weak lines more often.
- **More openings and deeper lines.**
- **Importing lines from PGN files.**
- Sounds, board themes, and keyboard shortcuts.

## Starting openings

The most common openings that are simple to learn, each with 2 or 3 main variations about 6 to 10 moves deep.

**You play White**
- Italian Game (Giuoco Piano, Two Knights Defense)
- Ruy Lopez (Morphy Defense / Closed, Berlin Defense)
- Queen's Gambit (Declined, Accepted, Slav)
- London System

**You play Black**
- Sicilian Defense (Open Sicilian main line, Alapin)
- French Defense (Advance, Exchange, Classical)
- Caro-Kann Defense (Advance, Classical)
- Queen's Gambit Declined (against 1.d4)

## Tech choices

| What | Choice | Why |
|---|---|---|
| Language | Plain HTML, CSS and JavaScript | No framework to learn. It runs in any browser. |
| Dev server | [Vite](https://vitejs.dev) | Reloads the page instantly when files change, and builds a version ready to publish. |
| Chess rules | [chess.js](https://github.com/jhlywa/chess.js) | Handles legal moves, check, castling, en passant, etc., so we don't write any rules ourselves. |
| Board | [chessground](https://github.com/lichess-org/chessground) | The board Lichess uses: drag and drop, legal move dots, animations. |
| Data | One JavaScript file per opening | Adding an opening means adding one file. No code changes. |

Requires [Node.js](https://nodejs.org) to be installed (for Vite and the libraries).

## Making it easy to expand

**The rule: the app code knows nothing about specific openings.** All opening knowledge lives in data files in `src/openings/`. To add an opening, you create a new file there and add one line to `src/openings/index.js`.

### Opening file format

Each variation is written as a plain list of moves from the start. Variations that share their first moves are merged automatically, so you never have to write the moves as a tree.

```js
// src/openings/italian-game.js
export default {
  id: "italian-game",
  name: "Italian Game",
  side: "white",                 // the side you play by default
  description: "Develop quickly and aim the bishop at Black's weak f7 square.",
  variations: [
    {
      name: "Giuoco Piano",
      moves: [
        { move: "e4",  why: "Takes the center and opens lines for the queen and bishop." },
        { move: "e5",  why: "Black claims an equal share of the center." },
        { move: "Nf3", why: "Develops a piece and attacks the e5 pawn.",
          mistakes: {
            "Qh5": "Bringing the queen out early lets Black develop with tempo by attacking it (...Nc6, ...Nf6)."
          }
        },
        { move: "Nc6", why: "Defends e5 while developing." },
        { move: "Bc4", why: "Develops toward f7, the weakest point in Black's camp." },
        // ...
      ]
    },
    {
      name: "Two Knights Defense",
      moves: [ /* starts with the same moves, then branches */ ]
    }
  ]
}
```

- `move`: the move in standard notation (SAN), like `e4`, `Nf3`, `O-O` or `exd5`.
- `why`: the idea behind the move. Every move has one, for both sides, so openings can later be practiced from either side.
- `mistakes` (optional): explanations for specific common wrong moves.

### Data checker

A script (`npm run check`) goes through every opening file and checks that:
- every move is legal
- variations that share moves agree with each other (e.g. two variations can't have you playing different moves in the same position)
- every move has a `why`
- every `mistakes` entry is a legal move in that position

Run it after adding or editing an opening, so mistakes in the data are caught before you practice them.

## Folder structure

```
Chess Opening Practice/
├── plan.md
├── index.html
├── package.json
├── src/
│   ├── main.js            # starts the app, switches between screens
│   ├── trainer.js         # practice logic: whose turn, check your move, pick variations
│   ├── openingTree.js     # merges variations into a tree
│   ├── board.js           # sets up the chessground board
│   ├── quiz.js            # quiz mode: order of openings, scoring
│   ├── ui/
│   │   ├── sidebar.js     # the opening panel on the left
│   │   └── panel.js       # the panel next to the board: status, feedback, buttons
│   ├── openings/
│   │   ├── index.js       # list of all openings
│   │   ├── italian-game.js
│   │   └── ...
│   └── style.css
└── scripts/
    └── check-openings.js  # the data checker
```

## Build steps

We'll do these one at a time, and check each in the browser before moving on. ✅ = done.

1. ✅ **Setup:** create the Vite project, install chess.js and chessground, and show a board on the page.
2. ✅ **Legal moves only:** connect chess.js to the board so only legal moves can be made.
3. ✅ **Opening data:** define the file format, write the Italian Game, and build the tree that merges its variations.
4. ✅ **Data checker:** write `npm run check`.
5. ✅ **Opening panel + practice mode:** the panel on the left; the computer plays book moves, your moves are checked, wrong moves are taken back with a hint, and you retry. "Line complete" with a mistake count and a "Practice again" button.
6. ✅ **Learn mode:** the Learn | Quiz switch, stepping through a variation with explanations, and a move list in both modes.
7. ✅ **The rest of the starting openings:** write the other 7 openings and run the checker on each.
8. ✅ **Mixed quiz:** choose openings, quiz them in a row, and see the results screen (with "Retry lines with mistakes").
9. ✅ **Layout for every screen:** a bigger board, a fixed-size panel on the right, a ☰ menu on tablets and phones.
10. ✅ **Publish the website:** live at https://willcardosostudio.github.io/chess-opening-practice/ and republished automatically on every push to `main`.
11. ✅ **Installable app (PWA):** app icon, opens full screen, works offline, updates itself. No App Store needed.
12. **(Optional, not planned) App Store / Google Play with Capacitor:** skipped for now, since it costs $99/year for Apple and the installable app covers personal use.

## Website and phone app

The same code can become all three of these, one after another:

1. **Website:** publish it for free (e.g. GitHub Pages or Netlify), so it works from any browser without running the server.
2. **Installable app (PWA):** add an app icon, a manifest and offline support. On a phone you can then "Add to Home Screen" and it opens full screen like a normal app, even without internet. Free, and no app store needed.
3. **App Store / Google Play (optional):** wrap the same website in a native app shell with [Capacitor](https://capacitorjs.com). This needs Xcode (for iPhone), an Apple developer account ($99/year) and/or a Google Play account ($25 once).

## Checking the openings

- `npm run check`: offline. Checks the opening files for illegal moves, missing explanations and conflicts between variations. Run it after every change.
- `npm run verify`: online. Compares every move against the Lichess masters database (how often strong players chose it) and checks the engine evaluation at the end of each line. It verifies the **moves**, not the **explanations**: those still need a human read.

## Notes

- Claude will write the explanations. They should be checked by someone who knows the openings (you!), and if anything seems off, tell Claude or edit the file directly.
- chessground's license (GPL-3) is fine for a personal website. It only matters if the code is ever sold or kept closed while being distributed.
