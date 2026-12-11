// Checks the openings against real chess knowledge, using two free Lichess services:
//   1. The masters database (games between strong players): how often each
//      book move was played in its position, and whether it's a top choice.
//   2. The cloud engine evaluation: whether your side is OK at the end of each line.
// Run it with:  npm run verify   (needs an internet connection; takes a few minutes
// the first time, then results are cached in .cache/ so re-runs are fast)
//
// Only chess moves are sent to Lichess.
import fs from 'node:fs';
import { openings } from '../src/openings/index.js';
import { buildTree, moveLabel } from '../src/openingTree.js';
import { variationLine } from '../src/trainer.js';

const CACHE_FILE = new URL('../.cache/verify.json', import.meta.url);
const DELAY_MS = 400; // be gentle with the free API

// Thresholds for flagging a move
const YOUR_MOVE_MIN_SHARE = 0.1; // your moves: played in at least 10% of master games
const OPP_MOVE_MIN_SHARE = 0.03; // opponent moves: at least 3% (they can be sidelines)
const EVAL_WARNING = -0.7; // final position worse than this (in pawns, for you)

let cache = {};
try {
  cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8'));
} catch {}
const saveCache = () => {
  fs.mkdirSync(new URL('../.cache/', import.meta.url), { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url) {
  if (url in cache) return cache[url];
  for (let attempt = 0; attempt < 5; attempt++) {
    await sleep(DELAY_MS);
    const response = await fetch(url, { headers: { 'User-Agent': 'chess-opening-practice-verifier' } });
    if (response.status === 429) {
      process.stdout.write(' (rate limited, waiting a minute)');
      await sleep(61_000);
      continue;
    }
    const result = response.ok ? await response.json() : null; // 404 = no data
    cache[url] = result;
    saveCache();
    return result;
  }
  throw new Error(`Gave up on ${url}`);
}

const uci = (node) => node.from + node.to;
const pct = (x) => `${Math.round(x * 100)}%`;

const flags = [];
let checked = 0;

for (const opening of openings) {
  const tree = buildTree(opening);
  for (const variation of opening.variations) {
    const where = `${opening.name}, "${variation.name}"`;
    process.stdout.write(`Checking ${where}...`);
    const line = variationLine(tree, variation.name);

    for (let i = 0; i < line.length; i++) {
      const node = line[i];
      const play = line.slice(0, i).map(uci).join(',');
      const data = await fetchJson(`https://explorer.lichess.ovh/masters?play=${play}&moves=12&topGames=0`);
      checked++;
      if (!data) continue;

      const total = data.white + data.draws + data.black;
      if (total < 30) break; // too few master games this deep to judge the rest

      const games = (m) => m.white + m.draws + m.black;
      const moves = data.moves ?? [];
      // Match by notation: Lichess writes castling as king-takes-rook (e1h1).
      const index = moves.findIndex((m) => m.san === node.san);
      const found = moves[index];
      const share = found ? games(found) / total : 0;
      const yours = node.color === opening.side;
      const top = moves[0] ? `${moves[0].san} (${pct(games(moves[0]) / total)})` : 'none';
      const label = moveLabel(i, node.san);

      if (!found) {
        flags.push(`${where}: ${label} was not among master moves here (${total} games). Most played: ${top}.`);
      } else if (yours && share < YOUR_MOVE_MIN_SHARE && i >= 4) {
        // (Your first two moves are skipped: they define the opening, e.g. the
        // London's 2.Bf4 is rarer than 2.c4, but it's the point of the opening.)
        flags.push(`${where}: your move ${label} is only played in ${pct(share)} of ${total} master games. Most played: ${top}.`);
      } else if (!yours && share < OPP_MOVE_MIN_SHARE) {
        flags.push(`${where}: opponent move ${label} is rare: ${pct(share)} of ${total} master games. Most played: ${top}.`);
      }
    }

    // Engine evaluation at the end of the line.
    const fen = line.at(-1).fen;
    const evalData = await fetchJson(`https://lichess.org/api/cloud-eval?fen=${encodeURIComponent(fen)}`);
    const pv = evalData?.pvs?.[0];
    if (!pv) {
      console.log(' done (no engine evaluation available for the final position)');
    } else {
      // Lichess gives the score from White's side; flip it for Black.
      const sign = opening.side === 'white' ? 1 : -1;
      const score = pv.mate !== undefined ? (pv.mate * sign > 0 ? 99 : -99) : (pv.cp / 100) * sign;
      const text = pv.mate !== undefined ? `mate in ${Math.abs(pv.mate)}` : `${score >= 0 ? '+' : ''}${score.toFixed(2)}`;
      console.log(` done (final position for you: ${text})`);
      if (score < EVAL_WARNING) flags.push(`${where}: the final position is worse for you (${text}).`);
    }
  }
}

console.log(`\nChecked ${checked} moves against the Lichess masters database.`);
if (flags.length === 0) {
  console.log('✅ Nothing suspicious found.');
} else {
  console.log(`\n${flags.length} thing(s) to look at:`);
  for (const flag of flags) console.log(`⚠️  ${flag}`);
}
