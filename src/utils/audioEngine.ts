// Audio & Indonesian Speech Engine for Game Edukasi IPAS Kelas III SDLB

class AudioEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;
  private idVoice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        const found =
          voices.find((v) => v.lang.toLowerCase() === 'id-id') ||
          voices.find((v) => v.lang.toLowerCase().startsWith('id')) ||
          voices.find((v) => v.name.toLowerCase().includes('indonesia')) ||
          null;
        if (found) {
          this.idVoice = found;
        }
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public speak(text: string, delayMs: number = 0) {
    if (!this.enabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();

    const trigger = () => {
      if (!this.enabled) return;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      if (this.idVoice) {
        utter.voice = this.idVoice;
      }
      utter.rate = 0.92;
      utter.pitch = 1.06;
      utter.volume = 1.0;
      window.speechSynthesis.speak(utter);
    };

    if (delayMs > 0) {
      window.setTimeout(trigger, delayMs);
    } else {
      trigger();
    }
  }

  // Tactile soft pop when clicking buttons
  public playClick() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  // Realistic synthesized acoustic animal sounds (safe for Game 1 without revealing animal name!)
  public playAnimalAcoustic(
    animalId: 'kucing' | 'ikan' | 'sapi' | 'ayam' | 'burung' | 'kelinci',
    variant?: 'petok' | 'kukuruyuk'
  ) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (animalId === 'kucing') {
      // Two expressive cat meows ("Meooong... meooong!")
      const makeMeow = (start: number, dur: number, peakFreq: number) => {
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        sub.type = 'triangle';

        osc.frequency.setValueAtTime(peakFreq * 0.72, start);
        osc.frequency.linearRampToValueAtTime(peakFreq, start + dur * 0.28);
        osc.frequency.exponentialRampToValueAtTime(peakFreq * 0.56, start + dur);

        sub.frequency.setValueAtTime(peakFreq * 0.72, start);
        sub.frequency.linearRampToValueAtTime(peakFreq, start + dur * 0.28);
        sub.frequency.exponentialRampToValueAtTime(peakFreq * 0.56, start + dur);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1100, start);
        filter.frequency.linearRampToValueAtTime(1650, start + dur * 0.3);
        filter.frequency.linearRampToValueAtTime(850, start + dur);
        filter.Q.value = 3.2;

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.28, start + 0.08);
        gain.gain.setValueAtTime(0.25, start + dur * 0.65);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(filter);
        sub.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        sub.start(start);
        osc.stop(start + dur + 0.02);
        sub.stop(start + dur + 0.02);
      };

      makeMeow(now, 0.62, 690);
      makeMeow(now + 0.78, 0.7, 640);
      return;
    }

    if (animalId === 'ikan') {
      // Fish have NO vocal sound heard by humans in air — play gentle calm water bubble ambience only
      const bubbleTimes = [0, 0.18, 0.38, 0.62];
      bubbleTimes.forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const base = 360 + idx * 70;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base, now + offset);
        osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + offset + 0.11);

        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.12, now + offset + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.14);
      });
      return;
    }

    if (animalId === 'sapi') {
      // Deep resonant cow "Mooooooo!"
      const makeMoo = (start: number, dur: number) => {
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        const f1 = ctx.createBiquadFilter();
        const f2 = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(118, start);
        osc.frequency.linearRampToValueAtTime(142, start + dur * 0.35);
        osc.frequency.linearRampToValueAtTime(126, start + dur * 0.75);
        osc.frequency.linearRampToValueAtTime(104, start + dur);

        vib.frequency.value = 5.5;
        vibGain.gain.value = 3.5;
        vib.connect(vibGain);
        vibGain.connect(osc.frequency);

        f1.type = 'lowpass';
        f1.frequency.setValueAtTime(540, start);
        f1.frequency.linearRampToValueAtTime(720, start + dur * 0.4);
        f1.frequency.linearRampToValueAtTime(420, start + dur);
        f1.Q.value = 2.4;

        f2.type = 'peaking';
        f2.frequency.value = 280;
        f2.gain.value = 8;

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.32, start + 0.18);
        gain.gain.setValueAtTime(0.3, start + dur * 0.72);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(f1);
        f1.connect(f2);
        f2.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        vib.start(start);
        osc.stop(start + dur + 0.04);
        vib.stop(start + dur + 0.04);
      };

      makeMoo(now, 1.35);
      return;
    }

    if (animalId === 'ayam') {
      const playClucks = (baseStart: number) => {
        // "Petok-petok-petok!"
        const clucks = [
          { t: 0, f: 420, d: 0.11 },
          { t: 0.16, f: 450, d: 0.11 },
          { t: 0.32, f: 430, d: 0.11 },
          { t: 0.5, f: 580, d: 0.24 },
        ];
        clucks.forEach((c) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(c.f * 0.85, baseStart + c.t);
          osc.frequency.linearRampToValueAtTime(c.f * 1.18, baseStart + c.t + c.d * 0.4);
          osc.frequency.exponentialRampToValueAtTime(c.f * 0.7, baseStart + c.t + c.d);

          filter.type = 'bandpass';
          filter.frequency.value = 1150;
          filter.Q.value = 3.0;

          gain.gain.setValueAtTime(0.001, baseStart + c.t);
          gain.gain.linearRampToValueAtTime(0.28, baseStart + c.t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, baseStart + c.t + c.d);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(baseStart + c.t);
          osc.stop(baseStart + c.t + c.d + 0.02);
        });
      };

      const playCrow = (baseStart: number) => {
        // "Ku-ku-ru-yuuuuuk!"
        const notes = [
          { t: 0, f1: 520, f2: 610, d: 0.16 },
          { t: 0.2, f1: 620, f2: 700, d: 0.16 },
          { t: 0.4, f1: 580, f2: 680, d: 0.18 },
          { t: 0.62, f1: 790, f2: 520, d: 0.72 },
        ];
        notes.forEach((n) => {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(n.f1, baseStart + n.t);
          osc.frequency.linearRampToValueAtTime(n.f2, baseStart + n.t + n.d);

          filter.type = 'bandpass';
          filter.frequency.value = 1400;
          filter.Q.value = 2.6;

          gain.gain.setValueAtTime(0.001, baseStart + n.t);
          gain.gain.linearRampToValueAtTime(0.28, baseStart + n.t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, baseStart + n.t + n.d);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(baseStart + n.t);
          osc.stop(baseStart + n.t + n.d + 0.02);
        });
      };

      if (variant === 'petok') {
        playClucks(now);
      } else if (variant === 'kukuruyuk') {
        playCrow(now);
      } else {
        playClucks(now);
        playCrow(now + 0.92);
      }
      return;
    }

    if (animalId === 'burung') {
      // Melodic songbird chirps ("Cuit-cuit-cuiiit!")
      const chirps = [
        { t: 0, f1: 2100, f2: 3200, d: 0.13 },
        { t: 0.18, f1: 2300, f2: 3500, d: 0.13 },
        { t: 0.38, f1: 2800, f2: 1950, d: 0.18 },
        { t: 0.65, f1: 2200, f2: 3600, d: 0.14 },
        { t: 0.83, f1: 2500, f2: 3900, d: 0.24 },
      ];
      chirps.forEach((c) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(c.f1, now + c.t);
        osc.frequency.exponentialRampToValueAtTime(c.f2, now + c.t + c.d * 0.7);
        osc.frequency.exponentialRampToValueAtTime(c.f1 * 1.1, now + c.t + c.d);

        gain.gain.setValueAtTime(0.001, now + c.t);
        gain.gain.linearRampToValueAtTime(0.24, now + c.t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + c.t + c.d);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + c.t);
        osc.stop(now + c.t + c.d + 0.02);
      });
      return;
    }

    if (animalId === 'kelinci') {
      // Soft gentle rabbit squeaks (decitan lembut kelinci)
      const squeaks = [0, 0.22, 0.48];
      squeaks.forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1450, now + offset);
        osc.frequency.exponentialRampToValueAtTime(1850, now + offset + 0.06);
        osc.frequency.exponentialRampToValueAtTime(1350, now + offset + 0.11);

        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.linearRampToValueAtTime(0.11, now + offset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.13);
      });
    }
  }

  // Applause + celebratory star fanfare + "Hebat! Jawabanmu benar!"
  public playApplauseAndPraise(customPraise?: string) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (ctx) {
      const now = ctx.currentTime;

      // Cheerful ascending major fanfare
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.1);
        gain.gain.setValueAtTime(0.22, now + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.36);
      });

      // Synthesized lively handclaps (tepuk tangan)
      const bufferSize = Math.floor(ctx.sampleRate * 0.09);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.022));
      }

      for (let c = 0; c < 14; c++) {
        const clapTime = now + 0.08 + c * 0.085 + (Math.random() * 0.025);
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1100 + Math.random() * 500;
        filter.Q.value = 1.4;

        const gain = ctx.createGain();
        gain.gain.value = 0.28;

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(clapTime);
      }
    }

    this.speak(customPraise || 'Hebat! Jawabanmu benar!', 450);
  }

  // Gentle encouraging prompt + "Ayo coba lagi!" + hint
  public playGentleRetry(hintText?: string) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (ctx) {
      const now = ctx.currentTime;
      const tones = [392, 349.23];
      tones.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.16);
        gain.gain.setValueAtTime(0.16, now + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 0.24);
      });
    }

    const message = hintText ? `Ayo coba lagi! ${hintText}` : 'Ayo coba lagi!';
    this.speak(message, 280);
  }
}

export const audioEngine = new AudioEngine();
