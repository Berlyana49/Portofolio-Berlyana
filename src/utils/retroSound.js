/**
 * Utility suara chiptune 8-bit ringan menggunakan Web Audio API.
 * Non-intrusif: default nonaktif sampai user mengaktifkan toggle SFX di navbar.
 */
class RetroSoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.06, type = 'square', volume = 0.035, delay = 0) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  click() {
    this.playTone(660, 0.045, 'square', 0.03);
    this.playTone(880, 0.05, 'triangle', 0.03, 0.035);
  }

  open() {
    this.playTone(523.25, 0.05, 'square', 0.028, 0);
    this.playTone(659.25, 0.05, 'square', 0.028, 0.045);
    this.playTone(783.99, 0.07, 'square', 0.028, 0.09);
  }

  save() {
    this.playTone(587.33, 0.06, 'triangle', 0.035, 0);
    this.playTone(783.99, 0.06, 'triangle', 0.035, 0.06);
    this.playTone(1046.5, 0.11, 'triangle', 0.035, 0.12);
  }
}

export const retroSound = new RetroSoundEngine();
