# Chess Opening Practice

A website and installable phone app (PWA) for memorizing chess openings: **Learn** mode steps through a line with explanations, **Quiz** mode makes you find your moves while the computer plays the opponent's book moves, and **Mixed quiz** tests several openings in a row. See `plan.md` for features, the opening data format and the roadmap.

- Live site: https://willcardosostudio.github.io/chess-opening-practice/
- Repo: https://github.com/WillCardosoStudio/chess-opening-practice (public)

## Working with this user

- The user is new to Claude Code and to dev tooling. Explain what you did in plain words, and give exact commands for anything they must run themselves (`! <command>`). For interactive/browser steps (e.g. `gh auth`), start them yourself where possible and open URLs for them.
- The user knows chess well: they can judge opening content and welcome opinions on next steps.
- **Publishing:** the user approved pushing small, tested changes to `main` automatically (every push republishes the public site). Ask first for anything bigger: renaming the repo/site, changing what's public, deleting things, rewriting git history.
- The project's git `user.email` is the GitHub noreply address (set locally in this repo). Don't change it.

## Commands

```sh
npm run dev           # dev server at http://localhost:5173 (hot reload)
npm run check         # offline check of all opening files (run after any opening change)
npm run test:browser  # end-to-end test in headless Chrome, ~30s (run after any app change)
npm run verify        # online: compares every move to the Lichess masters DB + engine eval
npm run build         # production build into dist/
```

Opening `index.html` directly (file://) does not work; it must go through Vite.

## Workflow for a change

1. Make the change.
2. `npm run check` (if openings changed) and `npm run test:browser` (if app code changed). For visual changes, also take screenshots with puppeteer-core (see `scripts/browser-test.js` for how it drives Chrome) and look at them.
3. Commit (no Claude attribution or Co-Authored-By line), then `git push`.
4. Watch the deploy: `gh run watch $(gh run list --limit 1 --json databaseId --jq '.[0].databaseId') --exit-status`.
5. Tell the user it's live. Installed phone apps update themselves the next time they're opened with internet (sometimes needs a full close and reopen).

The GitHub Actions workflow (`.github/workflows/deploy.yml`) runs `npm run check` and the build before publishing, so broken opening data never goes live.

## Code map

| File | What it does |
|---|---|
| `index.html` | Page skeleton: top bar (phone/tablet), sidebar (mode switch, Mixed quiz button, opening list, settings), board area, panel |
| `src/main.js` | Wires everything together: mode switch, Learn mode, Quiz mode, Mixed quiz, settings |
| `src/trainer.js` | Quiz logic for one variation (`Trainer`), plus `variationLine()` |
| `src/openingTree.js` | Merges an opening's variations into a move tree (`buildTree`), `moveLabel()` |
| `src/mixedQuiz.js` | Builds and shuffles the list of lines for a Mixed quiz |
| `src/board.js` | chessground board setup; `showPosition()` syncs it with chess.js and sets which side may move |
| `src/sound.js` | Synthesized wooden move sound (Web Audio, no files); captures are one higher, crisper knock |
| `src/pieceSets.js` | The piece designs in Settings, and each one's size/position on the board |
| `src/pieces/<design>/*.svg` | Piece pictures (credits and licences: `public/piece-credits.txt`) |
| `src/ui/sidebar.js` | Opening list (only one opening open at a time) |
| `src/ui/panel.js` | Right-hand panel: status, buttons (always above the explanation), feedback, move list |
| `src/ui/mixedSetup.js` | Mixed quiz setup screen |
| `src/ui/menu.js` | Slide-out ☰ menu on tablet/phone |
| `src/openings/*.js` | One file per opening; listed in `src/openings/index.js` |
| `scripts/check-openings.js` | `npm run check` |
| `scripts/verify-openings.js` | `npm run verify` (cache in `.cache/`, gitignored) |
| `scripts/browser-test.js` | `npm run test:browser` |
| `vite.config.js` | `base: './'` and the PWA (manifest + service worker) config |
| `public/icons/` | App icons (white knight on green) |

## Things to know (gotchas)

- **Opening data:** a move shared by several variations only needs its `why`/`mistakes` written once; the tree merges them. That's why the trainer and Learn mode read moves from tree nodes (`variationLine`), not from the raw variation lists.
- **Your moves must be unique per position** across variations (you can't know which line the opponent picks). `npm run check` enforces this. Opponent moves may branch freely.
- **SAN must be canonical** (e.g. `Bb5+` with the check sign). `mistakes` keys are checked against chess.js by `npm run check`.
- **Explanations aren't machine-verified.** `npm run verify` checks the moves only. When writing new explanations, be accurate and ask the user to review them.
- **Layout:** three columns at ≥1100px (sidebar | board | fixed 380px panel), ☰ menu below that, single column under 800px. The board is sized with container query units (`min(100cqw, 100cqh)`) and `align-items: flex-start` stops it stretching. `.main` has `overflow: hidden` because chessground's a-h labels stick out 2px.
- **chessground:** the `cg-wrap` and `orientation-black` classes are on `#board` itself. It redraws on resize by itself (ResizeObserver).
- **Pieces and labels must never touch** (user's request). Piece sizes (`fit` in `pieceSets.js`) and `--label-size` in `style.css` are tuned together; `npm run test:browser` checks every design at three screen sizes.
- **Adding a piece design:** only use openly licensed ones (several Lichess sets are non-commercial only), and add it to `public/piece-credits.txt`.
- **Paths:** keep asset paths relative (the site lives in a sub-folder on GitHub Pages). Put static files in `public/`.
- **PWA:** the service worker is only active in the built site, not in `npm run dev`. To test offline behavior, build, serve `dist/` from a sub-folder, and use puppeteer's `page.setOfflineMode(true)`.
- **Sound:** browsers only allow audio after a user gesture; `sound.js` starts the AudioContext lazily. iPhones in silent mode don't play web audio.
- **localStorage keys:** `mode` (learn/quiz), `mixedSettings`, `sound` (on/off), `pieces` (id of the chosen piece design).
- **Testing tip:** in Chrome, elements inside a *closed* `<details>` can still report a bounding box, so test helpers must check `element.checkVisibility()` before clicking.
- **Lichess explorer API** writes castling as king-takes-rook (`e1h1`); `verify-openings.js` matches moves by SAN for that reason. The masters endpoint works without login; the lichess-games endpoint needs auth.
- **`npm audit` warnings** (glob/minimatch) come from build-only dependencies of vite-plugin-pwa; they never ship to users. Don't run `npm audit fix --force`.
- **License:** chessground is GPL-3, fine for this public personal site.
