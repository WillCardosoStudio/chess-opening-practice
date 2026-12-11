# Chess Opening Practice

A website for memorizing chess openings. Learn a line move by move with explanations, then quiz yourself: the computer plays the opponent's book moves and you have to find yours.

Live at https://willcardosostudio.github.io/chess-opening-practice/ (installable on phones via "Add to Home Screen").

See [plan.md](plan.md) for how it works and what's planned, and [CLAUDE.md](CLAUDE.md) for development notes.

## Running it locally

```sh
npm install
npm run dev      # then open http://localhost:5173
```

## Other commands

- `npm run check`: checks the opening files for illegal moves, missing explanations, etc.
- `npm run verify`: compares every move against the Lichess masters database (needs internet).
- `npm run test:browser`: clicks through the whole app in headless Chrome (needs Google Chrome installed).
- `npm run build`: builds the site into `dist/`.

Changes pushed to `main` are published automatically to GitHub Pages.
