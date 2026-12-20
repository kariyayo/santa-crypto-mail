import { ensureAudioContext } from './sfx.js';

/**
 * Gentle Low-Volume Christmas Bell & Music-Box Waltz BGM (Web Audio API).
 * Cozy background ambience that softly drifts behind the mystery desk.
 */

const BGM_VOLUME = 0.26;

const NOTE_FREQ = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const STEP_SEC = 0.33;
const TOTAL_STEPS = 108;

const MELODY_EVENTS = [
  [0, 'G4', 2, 0.7],
  [2, 'C5', 2.5, 0.9],
  [4, 'C5', 1.2, 0.74],
  [5, 'D5', 1.2, 0.78],
  [6, 'C5', 1.2, 0.74],
  [7, 'B4', 1.4, 0.72],
  [8, 'A4', 2.4, 0.86],
  [10, 'A4', 2.2, 0.74],
  [12, 'A4', 2.2, 0.76],
  [14, 'D5', 2.5, 0.92],
  [16, 'D5', 1.2, 0.76],
  [17, 'E5', 1.2, 0.8],
  [18, 'D5', 1.2, 0.76],
  [19, 'C5', 1.4, 0.74],
  [20, 'B4', 2.4, 0.86],
  [22, 'G4', 2.2, 0.72],
  [24, 'G4', 2.2, 0.76],
  [26, 'E5', 2.5, 0.94],
  [28, 'E5', 1.2, 0.78],
  [29, 'F5', 1.2, 0.82],
  [30, 'E5', 1.2, 0.78],
  [31, 'D5', 1.4, 0.76],
  [32, 'C5', 2.4, 0.88],
  [34, 'A4', 2.2, 0.74],
  [36, 'G4', 1.2, 0.66],
  [37, 'G4', 1.2, 0.7],
  [38, 'A4', 2.4, 0.84],
  [40, 'D5', 2.4, 0.88],
  [42, 'B4', 2.4, 0.84],
  [44, 'C5', 4.5, 0.94],
  [46, 'E5', 2.4, 0.4],
  [47, 'G5', 2.6, 0.34],
  [48, 'G4', 2.0, 0.7],
  [50, 'C5', 2.4, 0.86],
  [52, 'C5', 2.2, 0.78],
  [54, 'C5', 2.2, 0.8],
  [56, 'B4', 4.2, 0.86],
  [60, 'B4', 2.2, 0.74],
  [62, 'C5', 2.4, 0.86],
  [64, 'B4', 2.2, 0.8],
  [66, 'A4', 2.4, 0.78],
  [68, 'G4', 4.2, 0.84],
  [72, 'D5', 2.2, 0.8],
  [74, 'E5', 2.4, 0.92],
  [76, 'D5', 2.2, 0.82],
  [78, 'C5', 2.4, 0.82],
  [80, 'G5', 2.6, 0.9],
  [82, 'G4', 2.2, 0.72],
  [84, 'G4', 1.2, 0.66],
  [85, 'G4', 1.2, 0.7],
  [86, 'A4', 2.4, 0.84],
  [88, 'D5', 2.4, 0.88],
  [90, 'B4', 2.4, 0.84],
  [92, 'C5', 5.5, 0.94],
  [95, 'G5', 3.5, 0.4],
  [98, 'E5', 3.2, 0.54],
  [100, 'A5', 3.2, 0.48],
  [102, 'G5', 3.6, 0.5],
  [104, 'D5', 3.4, 0.46],
  [106, 'E5', 2.4, 0.34],
];

const PAD_EVENTS = [
  [2, ['C3', 'G3', 'E4'], 6],
  [8, ['F3', 'C4'], 6],
  [14, ['D3', 'A3', 'F4'], 4],
  [18, ['G3', 'B3', 'F4'], 2],
  [20, ['G3', 'D4'], 6],
  [26, ['C3', 'G3', 'E4'], 6],
  [32, ['F3', 'C4'], 6],
  [38, ['D3', 'A3', 'F4'], 2],
  [40, ['G3', 'B3', 'F4'], 4],
  [44, ['C3', 'G3', 'E4'], 6],
  [50, ['C3', 'G3', 'E4'], 6],
  [56, ['G3', 'D4'], 6],
  [62, ['A3', 'E4'], 6],
  [68, ['G3', 'D4'], 6],
  [74, ['C3', 'G3', 'E4'], 6],
  [80, ['E3', 'B3'], 4],
  [84, ['G3', 'D4'], 2],
  [86, ['D3', 'A3', 'F4'], 2],
  [88, ['G3', 'B3', 'F4'], 4],
  [92, ['C3', 'G3', 'E4'], 6],
  [98, ['F3', 'C4'], 6],
  [104, ['G3', 'D4'], 4],
];

const melodyByStep = new Map();
for (const ev of MELODY_EVENTS) {
  const list = melodyByStep.get(ev[0]) || [];
  list.push(ev);
  melodyByStep.set(ev[0], list);
}
const padByStep = new Map();
for (const ev of PAD_EVENTS) padByStep.set(ev[0], ev);

let enabled = true;
let isPlaying = false;
let timerId = null;
let currentStep = 0;
let nextStepTime = 0;

let graphCtx = null;
let masterGain = null;
let dryBus = null;
let padBus = null;
let noiseBuffer = null;

function ensureGraph(ctx) {
  if (graphCtx === ctx && masterGain) return true;
  graphCtx = ctx;

  masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.connect(ctx.destination);

  const masterFilter = ctx.createBiquadFilter();
  masterFilter.type = 'lowpass';
  masterFilter.frequency.setValueAtTime(4400, ctx.currentTime);
  masterFilter.connect(masterGain);

  dryBus = ctx.createGain();
  dryBus.gain.setValueAtTime(0.88, ctx.currentTime);
  dryBus.connect(masterFilter);

  const delayNode = ctx.createDelay(1.0);
  delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);
  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = 'lowpass';
  delayFilter.frequency.setValueAtTime(2200, ctx.currentTime);
  const fb = ctx.createGain();
  fb.gain.setValueAtTime(0.28, ctx.currentTime);
  const wet = ctx.createGain();
  wet.gain.setValueAtTime(0.32, ctx.currentTime);

  dryBus.connect(delayNode);
  delayNode.connect(delayFilter);
  delayFilter.connect(fb);
  fb.connect(delayNode);
  delayFilter.connect(wet);
  wet.connect(masterFilter);

  padBus = ctx.createBiquadFilter();
  padBus.type = 'lowpass';
  padBus.frequency.setValueAtTime(840, ctx.currentTime);
  padBus.connect(masterGain);

  const len = Math.floor(ctx.sampleRate * 0.16);
  noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.35));
  }
  return true;
}

function scheduleBell(ctx, time, freq, durationSec, velocity = 0.85) {
  const dur = Math.max(0.55, durationSec * 1.45);
  const baseGain = 0.055 * velocity;

  const osc1 = ctx.createOscillator();
  const g1 = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, time);
  g1.gain.setValueAtTime(0.0001, time);
  g1.gain.linearRampToValueAtTime(baseGain, time + 0.016);
  g1.gain.exponentialRampToValueAtTime(0.0001, time + dur);
  osc1.connect(g1);
  g1.connect(dryBus);
  osc1.start(time);
  osc1.stop(time + dur + 0.03);

  const osc2 = ctx.createOscillator();
  const g2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, time);
  g2.gain.setValueAtTime(0.0001, time);
  g2.gain.linearRampToValueAtTime(baseGain * 0.24, time + 0.01);
  g2.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.52);
  osc2.connect(g2);
  g2.connect(dryBus);
  osc2.start(time);
  osc2.stop(time + dur * 0.55 + 0.03);
}

function schedulePad(ctx, time, noteNames, durationSec) {
  const dur = durationSec + 0.28;
  const perNote = 0.022 / Math.max(1, noteNames.length * 0.55);
  for (const name of noteNames) {
    const freq = NOTE_FREQ[name];
    if (!freq) continue;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(perNote, time + 0.14);
    g.gain.setValueAtTime(perNote * 0.85, time + Math.max(0.16, durationSec - 0.18));
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(padBus);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }
}

function scheduleSleighBell(ctx, time, accent = false) {
  if (!noiseBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(accent ? 7600 : 6800, time);
  bp.Q.setValueAtTime(4.2, time);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, time);
  g.gain.linearRampToValueAtTime(accent ? 0.015 : 0.009, time + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);
  src.connect(bp);
  bp.connect(g);
  g.connect(dryBus);
  src.start(time);
}

function scheduleStep(ctx, step, time) {
  const melodies = melodyByStep.get(step);
  if (melodies) {
    for (const [, noteName, durSteps, vel] of melodies) {
      const freq = NOTE_FREQ[noteName];
      if (freq) scheduleBell(ctx, time, freq, durSteps * STEP_SEC, vel);
    }
  }
  const pad = padByStep.get(step);
  if (pad) schedulePad(ctx, time, pad[1], pad[2] * STEP_SEC);

  if (step >= 2) {
    const posInBar = (step - 2) % 6;
    if (posInBar === 0) scheduleSleighBell(ctx, time, true);
    else if (posInBar === 4 && step < 96) scheduleSleighBell(ctx, time, false);
  }
}

function schedulerTick() {
  if (!isPlaying || !enabled || document.hidden) return;
  const ctx = ensureAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  if (nextStepTime < ctx.currentTime - 0.15) {
    nextStepTime = ctx.currentTime + 0.05;
  }
  while (nextStepTime < ctx.currentTime + 0.25) {
    scheduleStep(ctx, currentStep, nextStepTime);
    currentStep = (currentStep + 1) % TOTAL_STEPS;
    nextStepTime += STEP_SEC;
  }
}

function fadeMaster(ctx, targetValue, seconds) {
  if (!masterGain) return;
  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
  masterGain.gain.linearRampToValueAtTime(targetValue, now + seconds);
}

function startLoop() {
  if (!enabled || isPlaying) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  ensureGraph(ctx);
  isPlaying = true;
  nextStepTime = ctx.currentTime + 0.08;
  fadeMaster(ctx, BGM_VOLUME, 0.75);

  if (timerId !== null) clearInterval(timerId);
  timerId = setInterval(schedulerTick, 100);

  if (ctx.state === 'suspended') {
    ctx.resume().then(() => {
      if (isPlaying && enabled) {
        nextStepTime = ctx.currentTime + 0.05;
        fadeMaster(ctx, BGM_VOLUME, 0.75);
        schedulerTick();
      }
    }).catch(() => {});
  } else {
    schedulerTick();
  }
}

function stopLoop() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
  isPlaying = false;
  if (graphCtx && masterGain) {
    fadeMaster(graphCtx, 0.0001, 0.25);
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (isPlaying) stopLoop();
  } else if (enabled && graphCtx) {
    startLoop();
  }
});

export const bgm = {
  unlockAndStart() {
    if (!enabled || isPlaying) return;
    startLoop();
  },
  setEnabled(flag) {
    enabled = Boolean(flag);
    if (enabled) startLoop();
    else stopLoop();
  },
  isEnabled() {
    return enabled;
  },
};
