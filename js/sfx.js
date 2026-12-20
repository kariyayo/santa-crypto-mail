/**
 * Cozy Mystery & Christmas Web Audio SFX Synthesizer.
 * Shares one AudioContext cleanly with bgm.js.
 */

let audioCtx = null;
let enabled = true;

export function ensureAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, { type = 'sine', gain = 0.075, delay = 0, slideTo = null } = {}) {
  if (!enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const vol = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  }

  vol.gain.setValueAtTime(0.0001, start);
  vol.gain.exponentialRampToValueAtTime(gain, start + 0.014);
  vol.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(vol);
  vol.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.03);
}

export const sfx = {
  setEnabled(flag) {
    enabled = Boolean(flag);
  },
  isEnabled() {
    return enabled;
  },

  click() {
    playTone(540, 0.06, { type: 'triangle', gain: 0.05 });
  },

  cardPlace() {
    playTone(440, 0.07, { type: 'triangle', gain: 0.07, slideTo: 587.33 });
    playTone(880, 0.09, { type: 'sine', gain: 0.045, delay: 0.03 });
  },

  cardRemove() {
    playTone(480, 0.08, { type: 'triangle', gain: 0.055, slideTo: 330 });
  },

  hintCoin() {
    playTone(987.77, 0.11, { type: 'sine', gain: 0.07, delay: 0 });
    playTone(1318.5, 0.24, { type: 'sine', gain: 0.08, delay: 0.08 });
  },

  puzzleIntro() {
    // Classic mysterious celesta intro chime
    const notes = [392.0, 493.88, 587.33, 739.99, 783.99];
    notes.forEach((f, i) => {
      playTone(f, i === notes.length - 1 ? 0.55 : 0.16, {
        type: 'sine',
        gain: 0.065,
        delay: i * 0.085,
      });
    });
  },

  judgeStart() {
    playTone(329.63, 0.12, { type: 'triangle', gain: 0.07, delay: 0 });
    playTone(440.0, 0.12, { type: 'triangle', gain: 0.07, delay: 0.09 });
    playTone(659.25, 0.22, { type: 'sine', gain: 0.08, delay: 0.18 });
  },

  stepTick() {
    playTone(620, 0.07, { type: 'triangle', gain: 0.055 });
  },

  equip() {
    playTone(587.33, 0.09, { type: 'triangle', gain: 0.07 });
    playTone(880.0, 0.14, { type: 'sine', gain: 0.065, delay: 0.055 });
  },

  copy() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      playTone(f, 0.14, { type: 'triangle', gain: 0.065, delay: i * 0.065 });
    });
  },

  blocked() {
    playTone(659.25, 0.1, { type: 'triangle', gain: 0.075, delay: 0 });
    playTone(987.77, 0.22, { type: 'sine', gain: 0.075, delay: 0.08 });
  },

  evil() {
    playTone(311.13, 0.18, { type: 'sawtooth', gain: 0.045, delay: 0 });
    playTone(277.18, 0.18, { type: 'sawtooth', gain: 0.045, delay: 0.14 });
    playTone(233.08, 0.3, { type: 'sawtooth', gain: 0.05, delay: 0.28 });
  },

  wrong() {
    // Sympathetic mystery "ざんねん…" cadence
    playTone(392.0, 0.2, { type: 'triangle', gain: 0.07, delay: 0 });
    playTone(369.99, 0.2, { type: 'triangle', gain: 0.065, delay: 0.18 });
    playTone(329.63, 0.42, { type: 'triangle', gain: 0.065, delay: 0.36 });
  },

  solved() {
    // Triumphant "ナゾ解明！！" fanfare!
    const melody = [
      [523.25, 0.13, 0],
      [659.25, 0.13, 0.1],
      [783.99, 0.13, 0.2],
      [1046.5, 0.22, 0.3],
      [987.77, 0.12, 0.48],
      [1046.5, 0.55, 0.58],
    ];
    melody.forEach(([freq, dur, delay]) => {
      playTone(freq, dur, { type: 'triangle', gain: 0.08, delay });
      playTone(freq * 2, dur * 0.7, { type: 'sine', gain: 0.025, delay });
    });
  },
};
