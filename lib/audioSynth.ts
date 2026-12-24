import { instruments, type Drum, type Stroke } from '@/data/rhythms';

interface Voice {
  nodes: AudioScheduledSourceNode[];
  scheduled: number;
}

export class DrumSynth {
  readonly context = new AudioContext();
  readonly analyser = this.context.createAnalyser();
  private readonly master = this.context.createGain();
  private readonly noise = this.context.createBuffer(1, this.context.sampleRate / 2, this.context.sampleRate);
  private readonly voices = new Set<Voice>();

  constructor() {
    const limiter = this.context.createDynamicsCompressor();
    limiter.threshold.value = -14;
    limiter.ratio.value = 8;
    this.master.gain.value = .58;
    this.analyser.fftSize = 1024;
    this.master.connect(limiter).connect(this.analyser).connect(this.context.destination);
    const samples = this.noise.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
  }

  resume() { return this.context.resume(); }

  hit(drum: Drum, stroke: Stroke, time = this.context.currentTime, velocity = 1, scheduled = false) {
    const { frequency, decay, noiseLevel, filter, bend, modes } = instruments[drum].strokes[stroke];
    const start = Math.max(time, this.context.currentTime);
    const pitch = frequency;
    const duration = decay;
    const voice: Voice = { nodes: [], scheduled: scheduled ? start : -1 };
    const sum = this.context.createGain();
    sum.gain.value = velocity;
    sum.connect(this.master);
    modes.forEach((mode, index) => {
      const tone = this.context.createOscillator();
      const envelope = this.context.createGain();
      tone.frequency.setValueAtTime(pitch * mode * bend, start);
      tone.frequency.exponentialRampToValueAtTime(pitch * mode, start + .042);
      envelope.gain.setValueAtTime(.48 / (1 + index * 2), start);
      envelope.gain.exponentialRampToValueAtTime(.0001, start + duration / (1 + index * .45));
      tone.connect(envelope).connect(sum);
      tone.start(start);
      tone.stop(start + duration + .01);
      voice.nodes.push(tone);
    });
    const noise = this.context.createBufferSource();
    const band = this.context.createBiquadFilter();
    const envelope = this.context.createGain();
    noise.buffer = this.noise;
    band.type = 'bandpass';
    band.frequency.value = filter;
    band.Q.value = .8;
    envelope.gain.setValueAtTime(noiseLevel, start);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + duration * .64);
    noise.connect(band).connect(envelope).connect(sum);
    noise.start(start);
    noise.stop(start + duration + .01);
    voice.nodes.push(noise);
    this.voices.add(voice);
    noise.onended = () => {
      voice.nodes.forEach(node => node.disconnect());
      sum.disconnect();
      this.voices.delete(voice);
    };
  }

  cancelFuture() {
    for (const voice of this.voices) {
      if (voice.scheduled > this.context.currentTime) voice.nodes.forEach(node => node.stop());
    }
  }

  close() { return this.context.close(); }
}
