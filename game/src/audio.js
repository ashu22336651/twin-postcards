// Tiny synthesized sound effects: no audio files and no network requests.
export class SoundBank {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  toggle() {
    this.muted = !this.muted;
    return this.muted;
  }

  ensureContext() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context?.state === "suspended") this.context.resume();
    return this.context;
  }

  tone(frequency, delay = 0, duration = .16, type = "sine", volume = .08) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + .018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + .03);
  }

  found(combo = 1) {
    const lift = Math.min(combo, 6) * 36;
    this.tone(660 + lift, 0, .16, "sine", .09);
    this.tone(880 + lift, .07, .2, "triangle", .08);
    this.tone(1320 + lift, .14, .22, "sine", .05);
  }

  missed() {
    this.tone(190, 0, .18, "triangle", .07);
    this.tone(142, .08, .22, "triangle", .06);
  }

  hint() {
    this.tone(1046, 0, .14, "sine", .06);
    this.tone(1568, .09, .18, "sine", .045);
  }

  complete() {
    [523, 659, 784, 1046].forEach((note, index) => this.tone(note, index * .11, .28, "triangle", .08));
  }
}
