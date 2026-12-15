// Tiny WebAudio synth: no files, no network. A bright two-note chime for a
// find (rising with the streak), a soft thud for a wrong tap, a shimmer for
// the hint ring, and a small fanfare when a scene is cleared.

let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', gain = 0.16) {
  const audio = ensure();
  if (!audio) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(amp).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
}

export function playWrong() {
  tone(150, 0, 0.18, 'triangle', 0.14);
  tone(110, 0.05, 0.2, 'triangle', 0.1);
}

export function playHint() {
  tone(990, 0, 0.3, 'sine', 0.07);
  tone(1320, 0.12, 0.34, 'sine', 0.06);
}

export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'sine', 0.16));
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.08);
}
