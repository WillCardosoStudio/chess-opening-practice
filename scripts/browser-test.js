// End-to-end test: starts the site, opens it in Chrome, and clicks through
// every main feature like a real user. Run it with:  npm run test:browser
//
// Uses your installed Google Chrome (set CHROME_PATH to use another browser).
// Takes about 30 seconds. Exits with an error if anything fails.
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';

const CHROME_PATH =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? '✅' : '❌'} ${name}${detail ? `  (${detail})` : ''}`);
  if (!ok) failures++;
}

// Start the dev server on a free port.
const server = await createServer({ server: { port: 0 }, logLevel: 'silent' });
await server.listen();
const url = server.resolvedUrls.local[0];

const browser = await puppeteer.launch({
  executablePath: CHROME_PATH,
  headless: 'new',
  args: ['--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
// Count move sounds (each knock creates one oscillator).
await page.evaluateOnNewDocument(() => {
  window.__knocks = 0;
  const original = AudioContext.prototype.createOscillator;
  AudioContext.prototype.createOscillator = function () {
    window.__knocks++;
    return original.call(this);
  };
});

// ---------- helpers ----------

const panel = () => page.$eval('#panel', (e) => e.innerText.replace(/\n+/g, ' | '));
const knocks = () => page.evaluate(() => window.__knocks);

// Clicks the first VISIBLE element matching `selector` whose text starts with `text`.
async function clickText(selector, text) {
  for (const el of await page.$$(selector)) {
    const matches = await el.evaluate((e, t) => e.textContent.trim().startsWith(t) && e.checkVisibility(), text);
    if (matches) return el.click();
  }
  throw new Error(`No visible ${selector} with text "${text}"`);
}

// Plays a move by clicking the from-square, then the to-square.
async function move(from, to) {
  const box = await (await page.$('#board cg-board')).boundingBox();
  const flipped = await page.$eval('#board', (e) => e.classList.contains('orientation-black'));
  const point = (sq) => {
    let file = sq.charCodeAt(0) - 97;
    let rank = Number(sq[1]) - 1;
    if (flipped) [file, rank] = [7 - file, 7 - rank];
    return { x: box.x + ((file + 0.5) * box.width) / 8, y: box.y + ((7 - rank + 0.5) * box.height) / 8 };
  };
  await page.mouse.click(point(from).x, point(from).y);
  await sleep(50);
  await page.mouse.click(point(to).x, point(to).y);
  await sleep(100);
}

// Waits until it's your move (or the line is complete).
async function waitForYourMove() {
  for (let i = 0; i < 40; i++) {
    const text = await panel();
    if (text.startsWith('Your move') || text.startsWith('Line complete')) return text;
    await sleep(150);
  }
  throw new Error(`Timed out waiting for your move. Panel: ${await panel()}`);
}

async function playMoves(moves) {
  for (const [from, to] of moves) {
    await move(from, to);
    await waitForYourMove();
  }
}

// ---------- tests ----------

try {
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });

  check('Welcome screen', (await panel()).startsWith('Pick an opening'));
  check('8 openings listed', (await page.$$('.opening')).length === 8);

  // Only one opening open at a time
  await clickText('summary', 'Italian Game');
  await clickText('summary', 'Ruy Lopez');
  await sleep(150); // the browser closes the other opening just after the click
  const open = await page.$$eval('details.opening[open] .opening-name', (els) => els.map((e) => e.textContent));
  check('Only one opening open at a time', open.length === 1 && open[0] === 'Ruy Lopez', open.join(', '));

  // Learn mode
  await clickText('summary', 'Italian Game');
  await clickText('.variation', 'Two Knights');
  check('Learn mode starts', (await panel()).startsWith('Starting position'));
  const buttonsBefore = await page.$eval('.actions', (e) => e.getBoundingClientRect().top);
  for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowRight');
  const buttonsAfter = await page.$eval('.actions', (e) => e.getBoundingClientRect().top);
  check('Arrow keys step through moves', (await panel()).includes('4. Ng5'));
  check('Previous/Next buttons stay in place', buttonsBefore === buttonsAfter);

  // Quiz mode, with a wrong move
  await clickText('.mode-toggle button', 'Quiz');
  await waitForYourMove();
  await playMoves([['e2', 'e4'], ['g1', 'f3']]);
  await move('f1', 'b5'); // the Ruy Lopez move: wrong here
  check('Wrong move is rejected with its explanation', (await panel()).includes("isn't the book move") && (await panel()).includes('Ruy Lopez'));
  await move('f1', 'c4');
  check('Correct move after a mistake is explained', (await waitForYourMove()).includes('Correct: 3. Bc4'));
  await playMoves([['f3', 'g5'], ['e4', 'd5'], ['c4', 'b5'], ['d5', 'c6'], ['b5', 'e2'], ['g5', 'f3'], ['f3', 'e5']]);
  check('Quiz line completes with mistake count', (await panel()).startsWith('Line complete') && (await panel()).includes('1 mistake'));

  // Sounds
  check('Move sounds played', (await knocks()) > 10, `${await knocks()} knocks`);
  await page.click('#sound-setting');
  const before = await knocks();
  await clickText('.action', 'Practice again');
  await waitForYourMove();
  await move('e2', 'e4');
  await waitForYourMove();
  check('No sounds when switched off', (await knocks()) === before);
  await page.click('#sound-setting');

  // A Black opening: board flipped, opponent moves first
  await clickText('summary', 'Caro-Kann');
  await clickText('.variation', 'Exchange');
  await waitForYourMove();
  const flipped = await page.$eval('#board', (e) => e.classList.contains('orientation-black'));
  check('Black opening: board flipped and opponent moved first', flipped && (await panel()).includes('e4'));

  // Mixed quiz: all three London lines
  await page.click('#mixed-quiz-button');
  await clickText('.chip', 'None');
  await clickText('.check', 'London System');
  await clickText('.check', 'Every variation');
  await clickText('.action', 'Start');
  const london = {
    e6: [['c1', 'f4'], ['e2', 'e3'], ['g1', 'f3'], ['f4', 'g3'], ['f1', 'd3'], ['c2', 'c3'], ['b1', 'd2'], ['f3', 'e5'], ['f2', 'f4']],
    c5: [['c1', 'f4'], ['e2', 'e3'], ['c2', 'c3'], ['b1', 'd2'], ['g1', 'f3'], ['f4', 'g3'], ['f1', 'd3'], ['f3', 'e5'], ['f2', 'f4']],
    kid: [['c1', 'f4'], ['e2', 'e3'], ['g1', 'f3'], ['f1', 'e2'], ['h2', 'h3'], ['c2', 'c3'], ['e1', 'g1']],
  };
  for (let n = 0; n < 3; n++) {
    await waitForYourMove();
    await move('d2', 'd4');
    await waitForYourMove();
    let rest;
    if ((await page.$eval('.move-list', (e) => e.innerText)).includes('Nf6')) {
      rest = london.kid;
    } else {
      await playMoves(london.e6.slice(0, 2)); // Bf4 and e3 are the same in both ...d5 lines
      rest = ((await page.$eval('.move-list', (e) => e.innerText)).includes('c5') ? london.c5 : london.e6).slice(2);
    }
    await playMoves(rest);
    await clickText('.action', n < 2 ? 'Next opening' : 'See results');
  }
  check('Mixed quiz: 3 lines, perfect score', (await panel()).startsWith('Perfect score'));

  // Phone layout
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.reload({ waitUntil: 'networkidle0' });
  await page.click('#menu-button');
  await sleep(300);
  check('Phone: ☰ menu opens', await page.$eval('#layout', (e) => e.classList.contains('menu-open')));
  await clickText('summary', 'French');
  await clickText('.variation', 'Advance');
  await sleep(300);
  check('Phone: menu closes after choosing', !(await page.$eval('#layout', (e) => e.classList.contains('menu-open'))));
  const board = await page.$eval('#board', (e) => e.getBoundingClientRect().width);
  check('Phone: board fills the width', board > 350, `${Math.round(board)}px`);

  check('No errors in the browser', errors.length === 0, errors.join(' / '));
} catch (error) {
  check('Test ran to the end', false, error.message);
} finally {
  await browser.close();
  await server.close();
}

console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
