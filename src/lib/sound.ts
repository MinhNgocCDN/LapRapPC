/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SoundEffects {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playClick() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  playSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.1, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.start();
      osc.stop(now + 0.55);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  playError() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.setValueAtTime(120, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.26);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  playBoot() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      // Short PC Beep on start
      const beepOsc = this.ctx.createOscillator();
      const beepGain = this.ctx.createGain();
      beepOsc.connect(beepGain);
      beepGain.connect(this.ctx.destination);
      beepOsc.type = 'sine';
      beepOsc.frequency.setValueAtTime(880, now);
      beepGain.gain.setValueAtTime(0.1, now);
      beepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      beepOsc.start();
      beepOsc.stop(now + 0.16);

      // Ambient system hum rising
      const ambientOsc = this.ctx.createOscillator();
      const ambientGain = this.ctx.createGain();
      ambientOsc.connect(ambientGain);
      ambientGain.connect(this.ctx.destination);
      ambientOsc.type = 'triangle';
      ambientOsc.frequency.setValueAtTime(60, now + 0.2);
      ambientOsc.frequency.linearRampToValueAtTime(220, now + 1.5);
      
      ambientGain.gain.setValueAtTime(0.001, now + 0.2);
      ambientGain.gain.linearRampToValueAtTime(0.08, now + 0.5);
      ambientGain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
      
      ambientOsc.start(now + 0.2);
      ambientOsc.stop(now + 2.1);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }
}

export const sfx = new SoundEffects();
