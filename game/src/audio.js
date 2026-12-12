// Tiny synthesized sound: no files, just oscillators shaped like splashes,
// card snaps and lantern chimes. Created on first user gesture.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { ctx = null; }
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

export const sfx = {
  playCard: () => tone(620, 0.12, "triangle", 0.1, 940),
  hit: () => { tone(180, 0.16, "square", 0.07, 70); tone(90, 0.2, "sine", 0.14, 45); },
  block: () => tone(340, 0.14, "triangle", 0.1, 240),
  hurt: () => tone(220, 0.22, "sawtooth", 0.06, 110),
  draw: () => tone(880, 0.07, "sine", 0.05, 1180),
  coin: () => { tone(1320, 0.09, "sine", 0.08); tone(1760, 0.14, "sine", 0.08, null, 0.07); },
  heal: () => { tone(523, 0.18, "sine", 0.09); tone(784, 0.24, "sine", 0.09, null, 0.1); },
  power: () => { tone(392, 0.2, "triangle", 0.1); tone(587, 0.26, "triangle", 0.1, null, 0.09); },
  death: () => tone(300, 0.5, "triangle", 0.12, 60),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.11, null, i * 0.13)),
  turn: () => tone(494, 0.12, "sine", 0.08, 659),
};
