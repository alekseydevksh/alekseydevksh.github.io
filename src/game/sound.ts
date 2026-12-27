import { live, useCity } from './store';

/**
 * All sound is made here from oscillators and noise, so there is nothing to download or license.
 * Browsers only allow it after a click, which is why it starts together with the walk.
 */
let ctx: AudioContext | null = null;
let master: GainNode;
let music: GainNode;
let effects: GainNode;
let wheels: GainNode;
let noise: AudioBuffer;

const LEVEL = 0.8;
const hz = (note: number) => 440 * 2 ** ((note - 69) / 12);

function tone(out: AudioNode, note: number, at: number, length: number, level: number, type: OscillatorType = 'triangle', attack = 0.01, slide = 0) {
  const osc = ctx!.createOscillator();
  const gain = ctx!.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(hz(note), at);
  if (slide) osc.frequency.exponentialRampToValueAtTime(hz(note + slide), at + length);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.linearRampToValueAtTime(level, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

function hiss(out: AudioNode, at: number, length: number, level: number, frequency: number, type: BiquadFilterType = 'lowpass') {
  const source = ctx!.createBufferSource();
  const filter = ctx!.createBiquadFilter();
  const gain = ctx!.createGain();
  source.buffer = noise;
  filter.type = type;
  filter.frequency.value = frequency;
  gain.gain.setValueAtTime(level, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  source.connect(filter).connect(gain).connect(out);
  source.start(at, Math.random() * 0.5, length + 0.05);
}

// ── Music: four soft chords, a bass and a few melody notes that never repeat exactly ──
const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64]];
const melody = [72, 74, 76, 79, 81, 84];
let beat = 0;
let nextBeat = 0;

function schedule() {
  if (!ctx || ctx.state !== 'running') return;
  if (nextBeat < ctx.currentTime) nextBeat = ctx.currentTime + 0.05;
  while (nextBeat < ctx.currentTime + 0.6) {
    const { night } = useCity.getState();
    const half = 60 / (night ? 66 : 84) / 2;
    const step = beat % 8;
    const chord = chords[Math.floor(beat / 8) % chords.length];
    const at = nextBeat;
    if (step === 0) chord.forEach((n, i) => tone(music, n, at + i * 0.03, half * 8.5, 0.05, 'triangle', 0.25));
    if (step === 0 || step === 5) tone(music, chord[0] - 12, at, half * 3, 0.13, 'sine', 0.02);
    if (Math.random() < (night ? 0.22 : 0.34)) tone(music, melody[Math.floor(Math.random() * melody.length)], at + (step % 2) * half * 0.15, half * 3, 0.045, 'sine');
    if (!night) {
      if (step % 4 === 0) tone(music, 40, at, 0.16, 0.14, 'sine', 0.004, -14);
      if (step % 2 === 1) hiss(music, at + half * 0.15, 0.04, 0.028, 6500, 'highpass');
      if (step % 4 === 2) hiss(music, at, 0.1, 0.03, 1800, 'bandpass');
    }
    nextBeat += half;
    beat++;
  }
}

// ── Effects ──
const sounds = {
  step: (t: number, v: number) => hiss(effects, t, 0.055, 0.16 * v, 650 + Math.random() * 250),
  click: (t: number) => tone(effects, 81, t, 0.06, 0.07, 'triangle', 0.002, -5),
  open: (t: number) => { tone(effects, 64, t, 0.22, 0.12); tone(effects, 71, t + 0.09, 0.3, 0.12); },
  close: (t: number) => { tone(effects, 71, t, 0.18, 0.09); tone(effects, 64, t + 0.08, 0.24, 0.09); },
  win: (t: number) => [72, 76, 79, 84].forEach((n, i) => tone(effects, n, t + i * 0.09, 0.45, 0.12)),
  pop: (t: number) => tone(effects, 67, t, 0.11, 0.14, 'triangle', 0.003, 9),
  crash: (t: number) => { hiss(effects, t, 0.35, 0.3, 900); tone(effects, 48, t, 0.3, 0.14, 'sawtooth', 0.004, -12); },
  thud: (t: number) => { tone(effects, 38, t, 0.22, 0.4, 'sine', 0.004, -10); hiss(effects, t, 0.09, 0.2, 1400); },
  hop: (t: number) => { tone(effects, 60, t, 0.12, 0.12, 'triangle', 0.004, 7); hiss(effects, t + 0.1, 0.06, 0.2, 1500); },
  kick: (t: number) => { tone(effects, 50, t, 0.12, 0.3, 'sine', 0.003, -14); hiss(effects, t, 0.04, 0.12, 2400); },
  bell: (t: number) => { tone(effects, 88, t, 0.5, 0.07, 'sine', 0.002); tone(effects, 88, t + 0.13, 0.6, 0.07, 'sine', 0.002); },
  horn: (t: number, v: number) => [0, 0.17].forEach((d) => { tone(effects, 65, t + d, 0.13, 0.05 * v, 'square'); tone(effects, 69, t + d, 0.13, 0.05 * v, 'square'); }),
  quack: (t: number, v: number) => [0, 0.16].forEach((d) => tone(effects, 62, t + d, 0.11, 0.07 * v, 'sawtooth', 0.01, -5)),
};
export type SoundName = keyof typeof sounds;

export function play(name: SoundName, volume = 1) {
  if (!ctx || ctx.state !== 'running' || useCity.getState().muted) return;
  sounds[name](ctx.currentTime + 0.005, volume);
}

/** People speak in short notes, each with their own pitch. */
export function speak(words: string, pitch: number) {
  if (!ctx || ctx.state !== 'running' || useCity.getState().muted) return;
  const syllables = Math.min(Math.ceil(words.length / 4), 12);
  for (let i = 0; i < syllables; i++) {
    tone(effects, pitch + ((words.charCodeAt(i * 3) || 0) % 6), ctx.currentTime + i * 0.085, 0.075, 0.075, 'triangle', 0.008, 2);
  }
}

/** Called every frame while the player moves: 0 is silent, 1 is full speed on wheels. */
export function rollWheels(amount: number) {
  if (ctx) wheels.gain.setTargetAtTime(amount * 0.13, ctx.currentTime, 0.08);
}

const volumeNow = () => {
  if (ctx) master.gain.setTargetAtTime(useCity.getState().muted ? 0 : LEVEL, ctx.currentTime, 0.08);
};

export function startSound() {
  if (ctx || typeof AudioContext === 'undefined') return;
  ctx = new AudioContext();
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  master = ctx.createGain();
  master.gain.value = useCity.getState().muted ? 0 : LEVEL;
  master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
  music = ctx.createGain();
  music.gain.value = 0.7;
  const soft = ctx.createBiquadFilter();
  soft.frequency.value = 2600;
  music.connect(soft).connect(master);
  effects = ctx.createGain();
  effects.connect(master);

  wheels = ctx.createGain();
  wheels.gain.value = 0;
  const rolling = ctx.createBufferSource();
  rolling.buffer = noise;
  rolling.loop = true;
  const rumble = ctx.createBiquadFilter();
  rumble.type = 'bandpass';
  rumble.frequency.value = 420;
  rolling.connect(rumble).connect(wheels).connect(effects);
  rolling.start();

  void ctx.resume();
  setInterval(schedule, 150);

  // Results in the small games already live in the store, so their sounds hang on it.
  useCity.subscribe((now, was) => {
    if (now.muted !== was.muted) volumeNow();
    if (now.open !== was.open) play(now.open ? 'open' : 'close');
    if (now.ride !== was.ride) play('hop');
    const won = (['piped', 'launched', 'released', 'tracked', 'mentored', 'shipped'] as const).some((k) => now[k] && !was[k]);
    if (won || now.stamped.length > was.stamped.length || now.inked.length > was.inked.length) play('win');
    if (now.tickets !== was.tickets) play(now.tickets.every((c) => c === 2) ? 'bell' : 'pop');
    if (now.headline !== was.headline) play('bell');
    if (now.industry !== was.industry) play('pop');
    if (now.storeButton !== was.storeButton) play('thud');
    if (now.floors !== was.floors) play('thud');
    now.broken.forEach((down, i) => { if (down !== was.broken[i]) play(down ? 'crash' : 'pop'); });
  });
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest?.('button, a')) play('click');
  });
  document.addEventListener('visibilitychange', () => {
    void (document.hidden ? ctx!.suspend() : ctx!.resume());
  });
}

/** Quieter the further away something is from the player. */
export const loudnessAt = (x: number, z: number) => Math.max(0, 1 - Math.hypot(x - live.pos.x, z - live.pos.z) / 16);
