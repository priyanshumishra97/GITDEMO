// A tiny romantic music-box engine built on the Web Audio API.
// No audio files needed — a soft synthesized melody loops forever.
// Music only starts after a user gesture (see startMusic callers).

export type MusicState = { playing: boolean; muted: boolean };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let delaySend: GainNode | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let playing = false;
let muted = false;
let nextTime = 0;
let step = 0;

const BEAT = 0.5; // seconds per beat — slow & dreamy

// Chord progression: C – Am – F – G
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 523.25],
  [220.0, 261.63, 329.63, 440.0],
  [174.61, 220.0, 261.63, 349.23],
  [196.0, 246.94, 293.66, 392.0],
];

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

// Gentle music-box melody (midi note, duration in beats) — 16 beats total
const MELODY: Array<[number, number]> = [
  [76, 1], [79, 1], [84, 2],
  [81, 1], [79, 1], [76, 2],
  [81, 1], [84, 1], [88, 2],
  [79, 1], [83, 1], [79, 2],
];
const LOOP_BEATS = 16;
const melodyAtBeat = new Map<number, { midi: number; dur: number }>();
{
  let b = 0;
  for (const [m, d] of MELODY) {
    melodyAtBeat.set(b, { midi: m, dur: d });
    b += d;
  }
}

function ensureCtx(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.8;
    master.connect(ctx.destination);

    // dreamy feedback delay for a magical, spacious feel
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.34;
    const damp = ctx.createBiquadFilter();
    damp.type = "lowpass";
    damp.frequency.value = 2400;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    delaySend = ctx.createGain();
    delay.connect(damp);
    damp.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    delaySend.connect(delay);
  }
  return ctx;
}

function playNote(freq: number, t: number, durSec: number, vol: number) {
  if (!ctx || !master || !delaySend) return;
  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  const overtone = ctx.createOscillator();
  overtone.type = "sine";
  overtone.frequency.value = freq * 2;
  const g = ctx.createGain();
  const g2 = ctx.createGain();
  g2.gain.value = 0.3;
  const dur = Math.max(durSec, 1.3);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  overtone.connect(g2);
  g2.connect(g);
  g.connect(master);
  g.connect(delaySend);
  osc.start(t);
  overtone.start(t);
  osc.stop(t + dur + 0.1);
  overtone.stop(t + dur + 0.1);
}

function playPad(freqs: number[], t: number, durSec: number) {
  if (!ctx || !master || !delaySend) return;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 1400;
  lp.connect(master);
  lp.connect(delaySend);
  for (const f of freqs) {
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = f;
    o.detune.value = Math.random() * 8 - 4;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.032, t + durSec * 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + durSec);
    o.connect(g);
    g.connect(lp);
    o.start(t);
    o.stop(t + durSec + 0.1);
  }
}

function schedule() {
  if (!ctx) return;
  while (nextTime < ctx.currentTime + 0.18) {
    const beat = step % LOOP_BEATS;
    if (beat % 4 === 0) playPad(CHORDS[(beat / 4) % 4 | 0], nextTime, BEAT * 4.6);
    const n = melodyAtBeat.get(beat);
    if (n) playNote(midi(n.midi), nextTime, n.dur * BEAT, 0.14);
    nextTime += BEAT;
    step++;
  }
}

export function startMusic() {
  const c = ensureCtx();
  if (c.state === "suspended") void c.resume();
  if (playing) return;
  playing = true;
  nextTime = c.currentTime + 0.08;
  step = 0;
  timer = setInterval(schedule, 40);
}

export function stopMusic() {
  if (timer) clearInterval(timer);
  timer = null;
  playing = false;
}

export function toggleMute(): boolean {
  muted = !muted;
  if (master && ctx) {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(muted ? 0 : 0.8, ctx.currentTime + 0.25);
  }
  return muted;
}

export function musicState(): MusicState {
  return { playing, muted };
}
