# Chess Opening Practice: Plan

## Goal

A website (and installable phone app) for memorizing chess openings. You pick an opening, the computer plays the book moves for the other side, and you have to answer with the correct book moves. If you play a wrong move, the board takes it back, explains why the book move is better, and you try again.

Memorize first, then understand: every move comes with a short explanation of the idea behind it.

- **Live:** https://willcardosostudio.github.io/chess-opening-practice/
- **Status:** the planned app is complete (see "Build history" below). New work is small features and more openings.

## How it works

- **Learn mode:** step through a variation with Previous / Next (or the ← → keys). Every move shows its explanation, and your moves also list common mistakes to avoid. The move list is clickable.
- **Quiz mode:** the opponent always plays book moves; if an opening has several variations you can pick one, or let it choose at random (the variation is only revealed at the end).
  - **Only legal moves are allowed**, with dots showing where a piece can go.
  - **Wrong (but legal) move:** the piece goes back and you see a specific explanation for that mistake if one is written, plus a hint (the idea behind the book move). Then you retry. Once you find it, the right move is explained.
  - **End of a line:** "Line complete" with your mistake count, and buttons to practice again or learn the line.
- **Mixed quiz:** choose openings (All / White / Black / any), one random variation each or every variation. They come in a random order; you're told the opening but not the variation. At the end: which lines were perfect, total mistakes, and "Retry lines with mistakes".
- **No game playing.** Practice stops at the end of the book line.

## Current features

1. **Openings list** on the left, grouped by the side you play. Clicking an opening opens its variations; only one opening is open at a time. Openings without variations show as "coming soon".
2. **Learn | Quiz switch** and a **Mixed quiz** button at the top of the list (the mode is remembered).
3. **Panel on the right:** status, buttons (always above the explanation so they don't move), explanations, and the move list.
4. **Move sounds:** a synthesized wooden knock for every move; captures play one higher, crisper knock. Works offline.
5. **Settings** at the bottom of the openings list: "Move sounds" on/off, and a choice of six piece designs (both remembered).
6. **Layout for every screen:**
   - Computer: openings list | board as big as fits | fixed-size panel.
   - Tablet: the openings list becomes a slide-out ☰ menu; board and panel side by side.
   - Phone: ☰ menu, full-width board, panel underneath. Moves can be played by tapping.
7. **Installable app (PWA):** "Add to Home Screen" gives a knight app icon that opens full screen, works offline and updates itself. Free, no App Store.

## Openings included

9 openings, 26 variations, each about 7 to 10 moves deep. All moves are checked against the Lichess masters database (`npm run verify`).

**You play White**
- Italian Game: Giuoco Piano (Pianissimo), Two Knights Defense
- Ruy Lopez: Closed (Morphy Defense), Open Variation, Berlin Defense
- Queen's Gambit: Declined (Tartakower), Accepted, Slav Defense
- London System: against ...d5/...e6, against ...d5/...c5, against the King's Indian setup

**You play Black**
- Sicilian Defense: Najdorf English Attack (6.Be3), Najdorf Classical (6.Be2), Alapin (2.c3)
- French Defense: Advance, Exchange, Classical Steinitz
- Caro-Kann Defense: Advance, Classical, Exchange
- Scandinavian Defense: Main Line (8.Nd5), Main Line (8.Qe2), 3.Nf3
- Queen's Gambit Declined: Tartakower, Exchange, Catalan

## Ideas for later

- **Progress tracking** saved on the device: which lines you know well and which you keep missing, shown in the openings list (e.g. a ✓ on mastered lines).
- **Spaced repetition:** the Mixed quiz gives you weak lines more often.
- **More openings and deeper lines.**
- Practice any opening from **either side** (e.g. the Italian as Black). The data already has explanations for both sides.
- Importing lines from PGN files.
- Board themes, more keyboard shortcuts.

## Tech choices

| What | Choice | Why |
|---|---|---|
| Language | Plain HTML, CSS and JavaScript | No framework to learn. It runs in any browser. |
| Dev server / build | [Vite](https://vitejs.dev) | Reloads the page instantly when files change, and builds the version that gets published. |
| Chess rules | [chess.js](https://github.com/jhlywa/chess.js) | Legal moves, check, castling, en passant, etc. |
| Board | [chessground](https://github.com/lichess-org/chessground) | The board Lichess uses: drag and drop, tap to move, legal move dots, animations. |
| Installable app | [vite-plugin-pwa](https://vite-pwa-org.netlify.app) | Generates the app manifest and the offline service worker. |
| Hosting | GitHub Pages + GitHub Actions | Free; every push to `main` is checked, built and published automatically. |
| Data | One JavaScript file per opening | Adding an opening means adding one file. No code changes. |

## Making it easy to expand

**The rule: the app code knows nothing about specific openings.** All opening knowledge lives in data files in `src/openings/`. To add an opening, create a new file there (copy an existing one), add it to `src/openings/index.js`, and run `npm run check`.

### Opening file format

Each variation is written as a plain list of moves from the start. Variations that share their first moves are merged automatically, so you never have to write the moves as a tree.

```js
// src/openings/italian-game.js
export default {
  id: "italian-game",
  name: "Italian Game",
  side: "white",                 // the side you play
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
        // ...
      ]
    },
    {
      name: "Two Knights Defense",
      moves: [
        { move: "e4" }, { move: "e5" }, // shared moves: no need to repeat `why`
        // ...then the moves where it branches, with explanations
      ]
    }
  ]
}
```

- `move`: the move in standard notation (SAN), like `e4`, `Nf3`, `O-O`, `exd5` or `Bb5+`.
- `why`: the idea behind the move. Every move has one, for both sides. A move shared by several variations only needs it once.
- `mistakes` (optional): explanations for specific common wrong moves.
- Your moves must be the same in every variation that reaches the same position (the opponent's moves can branch).

## Checking and testing

- `npm run check`: offline. Checks the opening files for illegal moves, missing explanations, conflicts between variations and badly written mistakes. Run it after every opening change. (The publish step runs it too.)
- `npm run verify`: online. Compares every move against the Lichess masters database and checks the engine evaluation at the end of each line. It verifies the **moves**, not the **explanations**: those still need a human read.
- `npm run test:browser`: opens the site in Chrome and clicks through every main feature (Learn, Quiz, wrong moves, sounds, a Black opening, Mixed quiz, phone layout). Run it after every app change.

## Folder structure

```
Chess Opening Practice/
├── CLAUDE.md              # guide for Claude in future chats: commands, workflow, gotchas
├── plan.md                # this file
├── README.md
├── index.html             # the page skeleton
├── vite.config.js         # build settings + installable app (PWA) settings
├── public/icons/          # app icons
├── .github/workflows/deploy.yml   # check, build and publish on every push
├── src/
│   ├── main.js            # connects everything: modes, Learn, Quiz, Mixed quiz, settings
│   ├── trainer.js         # quiz logic for one variation
│   ├── openingTree.js     # merges variations into a move tree
│   ├── mixedQuiz.js       # builds the Mixed quiz list
│   ├── board.js           # the chessground board
│   ├── sound.js           # synthesized move sounds
│   ├── style.css
│   ├── ui/
│   │   ├── sidebar.js     # openings list
│   │   ├── panel.js       # right-hand panel
│   │   ├── mixedSetup.js  # Mixed quiz setup screen
│   │   └── menu.js        # ☰ menu on tablet/phone
│   └── openings/
│       ├── index.js       # list of all openings
│       └── *.js           # one file per opening
└── scripts/
    ├── check-openings.js  # npm run check
    ├── verify-openings.js # npm run verify
    └── browser-test.js    # npm run test:browser
```

## Build history

1. ✅ Setup: Vite project, chess.js and chessground, a board on the page.
2. ✅ Legal moves only.
3. ✅ Opening data format, the Italian Game, and the tree that merges variations.
4. ✅ Data checker (`npm run check`).
5. ✅ Openings list + Quiz mode.
6. ✅ Learn mode and the move list.
7. ✅ The other 7 openings.
8. ✅ Mixed quiz, plus `npm run verify` against the Lichess masters database.
9. ✅ Layout for every screen.
10. ✅ Published on GitHub Pages with automatic publishing.
11. ✅ Installable app (PWA).
12. ✅ Polish: one opening open at a time, wooden move sounds, settings, browser test.
13. ⏭️ App Store / Google Play (Capacitor): skipped on purpose. It costs $99/year for Apple, and the installable app covers personal use.

## Notes

- Claude writes the explanations. They should be checked by someone who knows the openings (you!); if anything seems off, tell Claude or edit the file directly.
- chessground's license (GPL-3) is fine for a public personal website.
