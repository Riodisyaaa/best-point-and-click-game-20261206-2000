// audio.js — the game's sounds, synthesised live with WebAudio: no sound
// files, no network. A soft click for a step, a chime for finding something,
// a warm swell when the lamp catches. Everything is guarded so the game
// plays silently until the player has clicked once.

export class SoundBank {
  constructor() {
    this.ctx = null;
  }

  /** Create the audio context on the first user gesture; browsers demand it. */
  unlock() {
    if (!this.ctx) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  /** One short tone: frequency in Hz, length in seconds, kind of wave. */
  tone(freq, seconds, kind = 'sine', gain = 0.08, when = 0) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = kind;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
    osc.connect(amp);
    amp.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + seconds + 0.05);
  }

  /** A footstep: a low, short thud. */
  playStep() {
    this.tone(140, 0.07, 'triangle', 0.03);
  }

  /** A picked-up object: two rising notes. */
  playPickup() {
    this.tone(660, 0.12, 'sine', 0.07);
    this.tone(880, 0.18, 'sine', 0.07, 0.09);
  }

  /** A puzzle solved: a small major chord, one note at a time. */
  playChime() {
    this.tone(523, 0.2, 'sine', 0.06);
    this.tone(659, 0.2, 'sine', 0.06, 0.1);
    this.tone(784, 0.3, 'sine', 0.06, 0.2);
  }

  /** The lamp catching: a warm swell that rises and holds. */
  playLampLit() {
    this.tone(392, 0.6, 'sine', 0.05);
    this.tone(523, 0.6, 'sine', 0.05, 0.12);
    this.tone(659, 0.9, 'sine', 0.05, 0.24);
    this.tone(784, 1.1, 'triangle', 0.04, 0.36);
  }
}
