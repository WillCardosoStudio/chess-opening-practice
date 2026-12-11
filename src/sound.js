// Move sounds: a short wooden "knock", generated in the browser with the Web
// Audio API (no sound files, so it also works offline).
//
// A knock is built from three layers, all very short so nothing "rings":
//   - thud:    a deep, quickly fading low tone that gives the knock its weight
//   - texture: bursts of noise filtered around a few frequencies, which sound
//              like wood (real wood doesn't have one clear musical note)
//   - edge:    a tiny crisp tap for the moment the piece hits the board
// A capture is a single knock too, but higher pitched and crisper, like one
// piece clacking against another.
//
// The on/off choice is remembered in the browser (localStorage).

// Each number is easy to tweak:
//   thudFreq/thudLevel/thudLength: pitch, loudness and length of the low thud
//   modes:    [frequency, sharpness (Q), loudness, length in seconds] of each wood texture
//   edgeFreq/edgeLevel: brightness and loudness of the tap
const MOVE = {
  volume: 0.55,
  thudFreq: 150,
  thudLevel: 0.3,
  thudLength: 0.055,
  modes: [
    [380, 3, 0.9, 0.05],
    [920, 4, 0.5, 0.035],
    [1700, 5, 0.25, 0.02],
  ],
  edgeFreq: 2500,
  edgeLevel: 0.25,
};

const CAPTURE = {
  volume: 0.48,
  thudFreq: 175,
  thudLevel: 0.22,
  thudLength: 0.045,
  modes: [
    [560, 4, 0.8, 0.045],
    [1300, 5, 0.6, 0.03],
    [2400, 6, 0.3, 0.018],
  ],
  edgeFreq: 3200,
  edgeLevel: 0.45,
};

// Band-pass filters remove most of a noise burst's energy, so the texture is boosted.
const TEXTURE_BOOST = 9;

let ctx = null;
let enabled = localStorage.getItem('sound') !== 'off'; // on by default

export const isSoundOn = () => enabled;

export function setSoundOn(on) {
  enabled = on;
  localStorage.setItem('sound', on ? 'on' : 'off');
}

// A short burst of random noise per audio context, reused by every knock.
const noiseBuffers = new WeakMap();
function noiseFor(c) {
  if (!noiseBuffers.has(c)) {
    const buffer = c.createBuffer(1, Math.floor(c.sampleRate * 0.1), c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseBuffers.set(c, buffer);
  }
  return noiseBuffers.get(c);
}

// Browsers only allow sound after the user has touched or clicked the page,
// so the audio system is started (or resumed) lazily.
function audio() {
  if (!ctx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    ctx = new AudioContext();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
document.addEventListener('pointerdown', audio, { once: true });

// A gain that jumps up almost instantly, then fades out over `length` seconds.
function envelope(c, time, level, length) {
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(level, time + 0.0015);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
  return gain;
}

function noiseBurst(c, time, length) {
  const source = c.createBufferSource();
  source.buffer = noiseFor(c);
  source.start(time);
  source.stop(time + length + 0.01);
  return source;
}

// One knock at `time`, into `destination`. Works with any audio context, so it
// can also be rendered offline (for testing).
export function knock(c, destination, time, capture = false) {
  const s = capture ? CAPTURE : MOVE;
  const out = c.createGain();
  out.gain.value = s.volume;
  out.connect(destination);

  // Thud: low sine, dropping a little in pitch, gone in ~50ms.
  const thud = c.createOscillator();
  thud.type = 'sine';
  thud.frequency.setValueAtTime(s.thudFreq, time);
  thud.frequency.exponentialRampToValueAtTime(s.thudFreq * 0.7, time + s.thudLength);
  thud.connect(envelope(c, time, s.thudLevel, s.thudLength)).connect(out);
  thud.start(time);
  thud.stop(time + s.thudLength + 0.01);

  // Texture: noise through a few band-pass filters (the "wood").
  for (const [freq, q, level, length] of s.modes) {
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    noiseBurst(c, time, length).connect(filter).connect(envelope(c, time, level * TEXTURE_BOOST, length)).connect(out);
  }

  // Edge: a very short bright tap.
  const edge = c.createBiquadFilter();
  edge.type = 'highpass';
  edge.frequency.value = s.edgeFreq;
  noiseBurst(c, time, 0.012).connect(edge).connect(envelope(c, time, s.edgeLevel, 0.012)).connect(out);
}

// Plays the sound for a move, e.g. playMoveSound('Nf3') or playMoveSound('exd5').
export function playMoveSound(san) {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  knock(c, c.destination, c.currentTime + 0.005, Boolean(san?.includes('x')));
}
