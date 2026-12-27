// Sound effects and the synthesised soundtrack.

/* sound */
let AC,
  currentScreen = '',
  note = 0;
function playTone(f, d = 0.12, v = 0.08, type = 'triangle', at = 0, to = f, out) {
  if (!saveData.sound) return;
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  AC.resume();
  const t = AC.currentTime + at,
    o = AC.createOscillator(),
    a = AC.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(to, t + d);
  a.gain.setValueAtTime(v, t);
  a.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(a).connect(out || AC.destination);
  o.start(t);
  o.stop(t + d);
}
const playArpeggio = (fs, gap, type, d = 0.18) =>
  fs.forEach((f, i) => playTone(f, d, 0.08, type, i * gap));
const SOUNDS = {
  click: () => playTone(520, 0.07, 0.06, 'sine', 0, 700),
  swap: () => playTone(300, 0.1, 0.07, 'sine', 0, 520),
  bad: () => playArpeggio([200, 150], 0.09, 'square', 0.1),
  match: (c) =>
    playArpeggio(
      [523, 659, 784].map((f) => f * (1 + c * 0.12)),
      0.05,
      'triangle',
    ),
  blast: () => {
    playTone(900, 0.4, 0.09, 'sawtooth', 0, 60);
    playArpeggio([1047, 1319, 1568], 0.07, 'square', 0.1);
  },
  win: () => playArpeggio([523, 659, 784, 1047, 784, 1047], 0.11, 'triangle', 0.25),
  lose: () => playArpeggio([392, 330, 262, 196], 0.18, 'sine', 0.3),
  lane: () => playTone(250, 0.12, 0.08, 'sawtooth', 0, 600),
  jump: () => playTone(280, 0.28, 0.1, 'square', 0, 900),
  slide: () => playTone(500, 0.3, 0.09, 'sawtooth', 0, 90),
  count: () => playTone(660, 0.15, 0.1, 'square'),
  go: () => playTone(990, 0.4, 0.1, 'square'),
  norm: () => playArpeggio([988, 1319], 0.07, 'square', 0.12),
  gold: () => playArpeggio([988, 1319, 1568, 1976], 0.06, 'square'),
  rain: () => playArpeggio([784, 988, 1175, 1568, 1976, 2349], 0.05, 'triangle'),
  hit: () => {
    playTone(160, 0.3, 0.2, 'sawtooth', 0, 40);
    playTone(90, 0.3, 0.15, 'square');
  },
  over: () => playArpeggio([660, 550, 440, 660], 0.14, 'square'),
  pick: () => playArpeggio([440, 660], 0.06, 'sine'),
  buy: () => playArpeggio([1319, 1760, 2217], 0.08, 'sine', 0.4),
  pan: () => playTone(200, 0.35, 0.07, 'sine', 0, 800),
  grand: () => playArpeggio([523, 523, 784, 1047, 988, 1047, 1319], 0.15, 'triangle', 0.4),
};
const playSound = (n, a) => SOUNDS[n](a);
/* original arcade soundtrack: swung beat, octave bass, offbeat chords, marimba hook, verse / answer / break */
const PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
/* [seconds per 16th, key, chords, hook, answer, drive 0-2] */
const TRACKS = {
  menu: [0.125, 0, [0, 5, 9, 7], '4..45.7.4.2.0.2.', '5..57.8.7.5.4...', 1],
  map: [0.12, 2, [0, 9, 5, 7], '0.24..5.7..5.42.', '7.89..8.7..5.4..', 1],
  puzzle0: [0.135, 0, [0, 7, 9, 5], '2..3..4.5.4.2...', '0..2..3.4.3.5...', 1],
  puzzle1: [0.128, 5, [0, 5, 7, 5], '55..3.5..7..5.3.', '22..0.2..3..4.5.', 1],
  sup: [0.115, -3, [9, 5, 0, 7], '5.54.5.7.8.75.4.', '9.98.7.8.5.45.7.', 2],
  kite: [0.102, 4, [0, 0, 5, 7], '0.352.357.53.578', '9.87.57.8.75.357', 2],
  terrace: [0.165, -5, [0, 5, 9, 7], '0...3...4..5....', '7...5...4..3....', 0],
};
let bus,
  hiss,
  next = 0,
  step = 0,
  cur = '';
function mix() {
  bus = AC.createDynamicsCompressor();
  bus.connect(AC.destination);
  hiss = AC.createBuffer(1, AC.sampleRate / 5, AC.sampleRate);
  const a = hiss.getChannelData(0);
  for (let i = 0; i < a.length; i++) a[i] = random() * 2 - 1;
}
function noise(at, d, v, f) {
  const s = AC.createBufferSource(),
    h = AC.createBiquadFilter(),
    g2 = AC.createGain(),
    t = AC.currentTime + at;
  s.buffer = hiss;
  h.type = 'highpass';
  h.frequency.value = f;
  g2.gain.setValueAtTime(v, t);
  g2.gain.exponentialRampToValueAtTime(0.001, t + d);
  s.connect(h).connect(g2).connect(bus);
  s.start(t);
  s.stop(t + d);
}
setInterval(() => {
  if (!AC || AC.state != 'running' || saveData.music === 0) return;
  if (!bus) mix();
  const id =
    currentScreen == 'kite' || currentScreen == 'intro'
      ? 'kite'
      : currentScreen == 'terrace' || currentScreen == 'gallery'
        ? 'terrace'
        : currentScreen == 'puzzle'
          ? saveData.cur % 5
            ? 'puzzle' + (saveData.cur % 2)
            : 'sup'
          : currentScreen == 'map'
            ? 'map'
            : 'menu';
  if (id != cur) {
    cur = id;
    step = 0;
    next = AC.currentTime + 0.05;
  }
  const [len, key, ch, hook, ans, drive] = TRACKS[id];
  next = Math.max(next, AC.currentTime);
  while (next < AC.currentTime + 0.12) {
    const i = step++,
      b = i % 16,
      bar = i >> 4,
      sec = (bar >> 2) % 3,
      root = ch[bar % 4],
      at = next - AC.currentTime + (i % 2 ? len * 0.18 : 0),
      hz = (n) => 261.63 * Math.pow(2, (n + key) / 12),
      note = (f, d, v, w, to) => playTone(f, d, v, w, at, to || f, bus);
    const n = (bar % 2 ? ans : hook)[b];
    if (n != '.' && sec < 2) {
      const f = hz(PEN[+n] + (sec ? 12 : 0));
      note(f, 0.22, 0.09, 'sine');
      note(f * 4, 0.04, 0.02, 'sine');
    }
    if ([0, 3, 6, 8, 11, 14].includes(b))
      note(hz(root - 24 + (b == 6 || b == 14 ? 12 : 0)), len * 1.8, 0.1, 'triangle');
    if (b % 4 == 2) for (const c of [0, 4, 7]) note(hz(root + c), 0.09, 0.012, 'square');
    if (drive) {
      if (b % (drive > 1 ? 4 : 8) == 0) note(150, 0.16, 0.22, 'sine', 45);
      if (b == 4 || b == 12) {
        noise(at, 0.13, 0.12, 1200);
        noise(at + 0.012, 0.08, 0.07, 1800);
      }
      if (i % 2 == 0) noise(at, 0.03, b % 4 == 2 ? 0.05 : 0.022, 8000);
      if (sec == 2 && b > 11) noise(at, 0.06, 0.08, 3000);
    }
    next += len;
  }
}, 25);
