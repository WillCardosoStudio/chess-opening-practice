// Move sounds: a short wooden "knock", generated in the browser with the Web
// Audio API (no sound files, so it also works offline). Captures get a
// sharper, slightly louder double knock.
//
// The on/off choice is remembered in the browser (localStorage).

let ctx = null;
let noise = null;
let enabled = localStorage.getItem('sound') !== 'off'; // on by default

export function isSoundOn() {
  return enabled;
}

export function setSoundOn(on) {
  enabled = on;
  localStorage.setItem('sound', on ? 'on' : 'off');
}

// Browsers only allow sound after the user has touched or clicked the page,
// so the audio system is started (or resumed) lazily.
function audio() {
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    ctx = new AudioContext();
    // A short burst of random noise, reused for the "click" of every knock.
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
document.addEventListener('pointerdown', audio, { once: true });

// One knock, starting at `time`:
//   - a hollow "body" tone that drops quickly in pitch (the wood resonating)
//   - a very short filtered noise "click" (the piece hitting the board)
function knock(c, time, { pitch = 520, volume = 0.5, clickFreq = 2200 } = {}) {
  const out = c.createGain();
  out.gain.value = volume;
  out.connect(c.destination);

  const body = c.createOscillator();
  body.type = 'triangle';
  body.frequency.setValueAtTime(pitch, time);
  body.frequency.exponentialRampToValueAtTime(pitch * 0.62, time + 0.06);
  const bodyGain = c.createGain();
  bodyGain.gain.setValueAtTime(0.0001, time);
  bodyGain.gain.exponentialRampToValueAtTime(1, time + 0.002);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.09);
  body.connect(bodyGain).connect(out);
  body.start(time);
  body.stop(time + 0.1);

  const click = c.createBufferSource();
  click.buffer = noise;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = clickFreq;
  filter.Q.value = 1.2;
  const clickGain = c.createGain();
  clickGain.gain.setValueAtTime(0.9, time);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.025);
  click.connect(filter).connect(clickGain).connect(out);
  click.start(time);
  click.stop(time + 0.03);
}

// Plays the sound for a move, e.g. playMoveSound('Nf3') or playMoveSound('exd5').
export function playMoveSound(san) {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const now = c.currentTime + 0.005;
  if (san?.includes('x')) {
    // Capture: a sharper knock with a quick second tap.
    knock(c, now, { pitch: 440, volume: 0.65, clickFreq: 3000 });
    knock(c, now + 0.035, { pitch: 600, volume: 0.35, clickFreq: 3400 });
  } else {
    knock(c, now);
  }
}
