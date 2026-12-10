import { hitsForSlice } from "@/lib/music/patterns";
import { loopSixteenths, resolveStep } from "@/lib/music/project";
import type { Hit, LeadVoice, Project, TrackId, TrackState } from "@/lib/music/types";
import { TRACK_IDS } from "@/lib/music/types";
import { chordNotes, midiToFreq } from "@/lib/music/theory";
import { audioBufferToWav } from "@/lib/music/wav";

type Graph = {
  ctx: BaseAudioContext;
  master: GainNode;
  duck: GainNode;
  drive: GainNode;
  comp: DynamicsCompressorNode;
  analyser: AnalyserNode;
  reverbIn: GainNode;
  reverbGain: GainNode;
  tracks: Record<TrackId, GainNode>;
  curves: Map<number, Float32Array>;
  sources: AudioScheduledSourceNode[];
};

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>();
const plateCache = new WeakMap<BaseAudioContext, AudioBuffer>();

let readProject: () => Project = () => {
  throw new Error("Meow DAW aún no está listo");
};

let live: Graph | null = null;
let playing = false;
let timer = 0;
let nextIndex = 0;
let playOriginTime = 0;
let playOriginIndex = 0;
let clockBpm = 150;
let endAbs = Infinity;
let mixStamp = "";

export function bindProject(fn: () => Project) {
  readProject = fn;
}

export function getAnalyser(): AnalyserNode | null {
  return live?.analyser ?? null;
}

export function isPlaying(): boolean {
  return playing;
}

export function getPlayIndex(): number {
  if (!playing || !live || !(live.ctx instanceof AudioContext)) return -1;
  const project = readProject();
  syncClock(project.bpm);
  const abs = absoluteIndex();
  if (!project.loop && abs >= endAbs) return -1;
  const loop16 = loopSixteenths(project);
  return ((Math.floor(abs) % loop16) + loop16) % loop16;
}

export async function togglePlayback() {
  if (playing) stopPlayback();
  else await startPlayback();
}

export async function startPlayback() {
  const graph = ensureLive();
  const ctx = graph.ctx;
  if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
  const project = readProject();
  stopSources(graph);
  graph.duck.gain.cancelScheduledValues(0);
  graph.duck.gain.setValueAtTime(1, ctx.currentTime);
  clockBpm = project.bpm;
  playOriginTime = ctx.currentTime + 0.06;
  playOriginIndex = 0;
  nextIndex = 0;
  endAbs = project.loop ? Infinity : loopSixteenths(project);
  playing = true;
  mixStamp = "";
  window.clearInterval(timer);
  timer = window.setInterval(tick, 25);
  tick();
}

export function stopPlayback() {
  playing = false;
  window.clearInterval(timer);
  if (!live) return;
  stopSources(live);
  const now = live.ctx.currentTime;
  live.duck.gain.cancelScheduledValues(now);
  live.duck.gain.setValueAtTime(1, now);
}

export async function previewChord(midis: number[]) {
  const graph = ensureLive();
  const ctx = graph.ctx;
  if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
  const project = readProject();
  applyMix(graph, project);
  const t = ctx.currentTime + 0.02;
  const track = project.tracks.chord;
  midis.forEach((midi) => {
    triggerTonal(graph, t, midi, 0.45, 0.8, 0, { ...track, decay: 0.55 }, "chord", project.room);
  });
}

export async function playRiser() {
  const graph = ensureLive();
  const ctx = graph.ctx;
  if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
  const project = readProject();
  applyMix(graph, project);
  triggerRiser(graph, ctx.currentTime + 0.02, 2.2, project.room);
}

export async function playDrop() {
  const graph = ensureLive();
  const ctx = graph.ctx;
  if (ctx instanceof AudioContext && ctx.state !== "running") await ctx.resume();
  const project = readProject();
  applyMix(graph, project);
  const t = ctx.currentTime + 0.02;
  const room = Math.max(project.room, 0.72);
  const kick = {
    ...project.tracks.kick,
    voice: "tail" as const,
    decay: Math.max(project.tracks.kick.decay, 0.82),
    drive: Math.max(project.tracks.kick.drive, 0.86),
    cutoff: Math.max(project.tracks.kick.cutoff, 0.7),
  };
  triggerKick(graph, t, kick, 35, room);
  triggerImpact(graph, t, room);
  sidechain(graph, t, Math.max(project.grit, 0.7));
  const step = project.steps[0];
  if (!step) return;
  const resolved = resolveStep(step, project);
  const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
  const chord = {
    ...project.tracks.chord,
    voice: "industrial" as const,
    drive: Math.max(project.tracks.chord.drive, 0.72),
    cutoff: Math.max(project.tracks.chord.cutoff, 0.66),
    decay: 0.42,
  };
  notes.forEach((midi) => triggerTonal(graph, t, midi + 12, 0.32, 0.78, 0, chord, "chord", room));
}

export async function renderWav(project: Project, loops: number): Promise<Blob> {
  const loop16 = loopSixteenths(project);
  const total16 = loop16 * Math.max(1, loops);
  const sp16 = 60 / project.bpm / 4;
  const duration = total16 * sp16 + 1.4;
  const ctx = new OfflineAudioContext(2, Math.ceil(44100 * duration), 44100);
  const graph = createGraph(ctx);
  applyMix(graph, project);
  const start = 0.05;
  let lastDuck = -1;
  for (let i = 0; i < total16; i += 1) {
    const time = start + i * sp16;
    const hits = hitsForSlice(project, i);
    for (const h of hits) fire(graph, project, h, time + h.offsetBeats * (60 / project.bpm));
    if (hits.some((h) => h.track === "kick" && h.midi !== 34 && h.midi !== 37) && time > lastDuck) {
      sidechain(graph, time, project.grit);
      lastDuck = time + 0.12;
    }
  }
  const rendered = await ctx.startRendering();
  return audioBufferToWav(rendered);
}

function ensureLive(): Graph {
  if (!live) {
    const ctx = new AudioContext();
    live = createGraph(ctx);
  }
  return live;
}

function tick() {
  if (!playing || !live || !(live.ctx instanceof AudioContext)) return;
  const project = readProject();
  const ctx = live.ctx;
  syncClock(project.bpm);
  applyMix(live, project);
  const sp16 = 60 / clockBpm / 4;
  const now = ctx.currentTime;
  const absNow = absoluteIndex();
  if (!project.loop && absNow >= endAbs) {
    stopPlayback();
    return;
  }
  const horizon = absNow + 0.22 / sp16;
  let guard = 0;
  while (nextIndex < horizon && guard < 64) {
    guard += 1;
    if (!project.loop && nextIndex >= endAbs) break;
    const time = playOriginTime + (nextIndex - playOriginIndex) * sp16;
    if (time >= now - 0.03) {
      const hits = hitsForSlice(project, nextIndex);
      for (const h of hits) fire(live, project, h, time + h.offsetBeats * (60 / clockBpm));
      if (hits.some((h) => h.track === "kick" && h.midi !== 34 && h.midi !== 37)) {
        sidechain(live, time, project.grit);
      }
    }
    nextIndex += 1;
  }
}

function syncClock(bpm: number) {
  if (!live || bpm === clockBpm) return;
  const ctx = live.ctx;
  const abs = absoluteIndex();
  playOriginIndex = abs;
  playOriginTime = ctx.currentTime;
  clockBpm = bpm;
}

function absoluteIndex(): number {
  if (!live) return 0;
  const sp16 = 60 / clockBpm / 4;
  return playOriginIndex + (live.ctx.currentTime - playOriginTime) / sp16;
}

function applyMix(graph: Graph, project: Project) {
  const offline = graph.ctx instanceof OfflineAudioContext;
  const room = clamp01(project.room);
  const grit = clamp01(project.grit);
  if (!offline) {
    const stamp = `${project.master}|${room.toFixed(3)}|${grit.toFixed(3)}|${TRACK_IDS.map((id) => {
      const t = project.tracks[id];
      return `${t.mute ? 0 : t.volume.toFixed(3)}`;
    }).join(",")}`;
    if (stamp === mixStamp && graph === live) return;
    if (graph === live) mixStamp = stamp;
  }
  const now = graph.ctx.currentTime;
  const wet = 0.06 + room * 0.7;
  const pre = 1 + grit * 1.05;
  const thresh = -11 - grit * 8;
  const ratio = 3.2 + grit * 5;
  if (offline) {
    graph.master.gain.value = project.master;
    graph.reverbGain.gain.value = wet;
    graph.drive.gain.value = pre;
    graph.comp.threshold.value = thresh;
    graph.comp.ratio.value = ratio;
    for (const id of TRACK_IDS) {
      const t = project.tracks[id];
      graph.tracks[id].gain.value = t.mute ? 0 : t.volume;
    }
    return;
  }
  graph.master.gain.setTargetAtTime(project.master, now, 0.015);
  graph.reverbGain.gain.setTargetAtTime(wet, now, 0.02);
  graph.drive.gain.setTargetAtTime(pre, now, 0.02);
  graph.comp.threshold.setTargetAtTime(thresh, now, 0.03);
  graph.comp.ratio.setTargetAtTime(ratio, now, 0.03);
  for (const id of TRACK_IDS) {
    const t = project.tracks[id];
    graph.tracks[id].gain.setTargetAtTime(t.mute ? 0 : t.volume, now, 0.015);
  }
}

function fire(graph: Graph, project: Project, h: Hit, time: number) {
  const when = graph.ctx instanceof AudioContext ? Math.max(time, graph.ctx.currentTime + 0.001) : time;
  const spb = 60 / (graph === live ? clockBpm : project.bpm);
  const dur = Math.max(0.05, h.durBeats * spb);
  const track = project.tracks[h.track];
  const room = clamp01(project.room);
  if (h.track === "kick") {
    if (h.midi === 34) triggerSwell(graph, when, dur, room);
    else triggerKick(graph, when, track, h.midi, room);
  } else if (h.track === "hat") triggerHat(graph, when, h.midi === 46, h.velocity, track);
  else if (h.track === "clap") triggerClap(graph, when, h.velocity, track, room);
  else if (h.track === "bass") {
    if (track.voice === "rumble") triggerRumble(graph, when, h.midi, dur, h.velocity, track, room);
    else if (track.voice === "acid") triggerAcidBass(graph, when, h.midi, dur, h.velocity, h.glideSemis, track);
    else triggerBass(graph, when, h.midi, dur, h.velocity, h.glideSemis, track);
  } else triggerTonal(graph, when, h.midi, dur, h.velocity, h.glideSemis, track, h.track === "lead" ? "lead" : "chord", room);
}

function createGraph(ctx: BaseAudioContext): Graph {
  const master = ctx.createGain();
  master.gain.value = 0.74;
  const drive = ctx.createGain();
  drive.gain.value = 1.8;
  const grit = ctx.createWaveShaper();
  grit.curve = softClip(1.55) as Float32Array<ArrayBuffer>;
  grit.oversample = "2x";
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.knee.value = 7;
  comp.ratio.value = 6;
  comp.attack.value = 0.0025;
  comp.release.value = 0.11;
  const clip = ctx.createWaveShaper();
  clip.curve = softClip(1.7) as Float32Array<ArrayBuffer>;
  clip.oversample = "2x";
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.72;
  const duck = ctx.createGain();
  duck.gain.value = 1;

  master.connect(drive);
  drive.connect(grit);
  grit.connect(comp);
  comp.connect(clip);
  clip.connect(analyser);
  analyser.connect(ctx.destination);
  duck.connect(master);

  const reverbIn = ctx.createGain();
  reverbIn.gain.value = 1;
  const reverb = ctx.createConvolver();
  reverb.buffer = plateImpulse(ctx);
  const reverbGain = ctx.createGain();
  reverbGain.gain.value = 0.45;
  reverbIn.connect(reverb);
  reverb.connect(reverbGain);
  reverbGain.connect(master);

  const tracks = {} as Record<TrackId, GainNode>;
  for (const id of TRACK_IDS) {
    const gain = ctx.createGain();
    gain.gain.value = 0.8;
    if (id === "kick" || id === "hat" || id === "clap") gain.connect(master);
    else gain.connect(duck);
    tracks[id] = gain;
  }

  return { ctx, master, duck, drive, comp, analyser, reverbIn, reverbGain, tracks, curves: new Map(), sources: [] };
}

function triggerKick(graph: Graph, time: number, track: TrackState, midi: number, room: number) {
  const { ctx } = graph;
  const dest = graph.tracks.kick;
  const flavor = kickFlavor(track.voice, midi);
  const heavy = midi === 35 || flavor === "tail";
  const metal = flavor === "metal";
  const decay = metal ? 0.07 + track.decay * 0.11 : heavy ? 0.3 + track.decay * 0.48 : 0.15 + track.decay * 0.3;
  const punchHz = metal ? 230 + track.cutoff * 90 : 155 + track.cutoff * 130;
  const bodyHz = metal ? 58 : Math.max(34, 40 + track.decay * 8);
  const osc = ctx.createOscillator();
  osc.type = "sine";
  const hit = metal ? 0.026 : 0.048;
  osc.frequency.setValueAtTime(punchHz, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(42, bodyHz * (metal ? 1.05 : 1.28)), time + hit);
  if (!metal && decay > hit + 0.05) {
    osc.frequency.exponentialRampToValueAtTime(bodyHz, time + Math.min(decay * 0.8, hit + 0.22));
  }
  const drive = shaper(graph, metal ? 0.72 + track.drive * 0.28 : 0.48 + track.drive * 0.5);
  const gain = ctx.createGain();
  adsr(gain.gain, time, decay, metal ? 0.58 : heavy ? 0.76 : 0.82);
  osc.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + decay + 0.06);

  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = metal ? 420 : 170;
  const send = ctx.createGain();
  const sendPeak = (metal ? 0.24 : heavy ? 0.7 : 0.22) * (0.3 + room * 0.95);
  adsr(send.gain, time, Math.min(0.55, decay + (heavy ? 0.18 : 0.04)), sendPeak);
  drive.connect(hp);
  hp.connect(send);
  send.connect(graph.reverbIn);

  const nodes: AudioNode[] = [osc, drive, gain, hp, send];
  if (!metal) {
    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.setValueAtTime(bodyHz, time);
    const subGain = ctx.createGain();
    adsr(subGain.gain, time, decay, heavy ? 0.34 : 0.4);
    sub.connect(subGain);
    subGain.connect(dest);
    sub.start(time);
    sub.stop(time + decay + 0.06);
    nodes.push(sub, subGain);
  }

  const clickLen = metal ? 0.014 + track.cutoff * 0.01 : 0.008 + track.cutoff * 0.01;
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const clickHp = ctx.createBiquadFilter();
  clickHp.type = "highpass";
  clickHp.frequency.value = metal ? 2200 : 1500;
  const click = ctx.createGain();
  adsr(click.gain, time, clickLen, metal ? 0.42 : 0.2 + track.cutoff * 0.28);
  src.connect(clickHp);
  clickHp.connect(click);
  click.connect(dest);
  src.start(time);
  src.stop(time + clickLen + 0.02);
  nodes.push(src, clickHp, click);

  if (heavy || metal) {
    const grit = ctx.createBufferSource();
    grit.buffer = noise(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = metal ? 1400 : 860;
    bp.Q.value = metal ? 3.2 : 1.4;
    const gritGain = ctx.createGain();
    adsr(gritGain.gain, time, metal ? 0.08 : 0.16 + room * 0.22, (metal ? 0.16 : 0.22) * (0.4 + room));
    grit.connect(bp);
    bp.connect(gritGain);
    gritGain.connect(graph.reverbIn);
    grit.start(time);
    grit.stop(time + 0.4);
    nodes.push(grit, bp, gritGain);
  }

  arm(graph, osc, nodes);
}

function triggerBass(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
) {
  const { ctx } = graph;
  const dest = graph.tracks.bass;
  const glideT = 0.035 + track.decay * 0.15;
  const cutoff = 160 + track.cutoff * 1800;
  const mix = ctx.createGain();
  const oscs: OscillatorNode[] = [];
  for (const cents of [-7, 0, 8]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.detune.setValueAtTime(cents, time);
    glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : glideT);
    osc.connect(mix);
    osc.start(time);
    osc.stop(time + dur + 0.06);
    oscs.push(osc);
  }
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = 5 + track.drive * 6;
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 55;
  const drive = shaper(graph, 0.4 + track.drive * 0.6);
  const gain = ctx.createGain();
  envFreq(filter.frequency, time, Math.min(dur, glideT + 0.08), cutoff * 1.7, Math.max(90, cutoff * 0.4));
  adsr(gain.gain, time, dur, 0.42 * vel);
  mix.connect(filter);
  filter.connect(drive);
  drive.connect(hp);
  hp.connect(gain);
  gain.connect(dest);

  const sub = ctx.createOscillator();
  sub.type = "sine";
  glideFreq(sub.frequency, time, midi + Math.round(glide * 0.4) - 12, midi - 12, glide === 0 ? 0 : glideT);
  const subGain = ctx.createGain();
  adsr(subGain.gain, time, dur, 0.32 * vel);
  sub.connect(subGain);
  subGain.connect(dest);
  sub.start(time);
  sub.stop(time + dur + 0.06);
  arm(graph, oscs[0], [...oscs, mix, filter, drive, hp, gain, sub, subGain]);
}

function triggerRumble(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  track: TrackState,
  room: number,
) {
  const { ctx } = graph;
  const dest = graph.tracks.bass;
  const amp = Math.max(0.045, Math.min(dur, 0.12));
  const sub = ctx.createOscillator();
  sub.type = "sine";
  sub.frequency.setValueAtTime(Math.max(28, midiToFreq(midi - 12)), time);
  const subGain = ctx.createGain();
  adsr(subGain.gain, time, amp, 0.34 * vel);
  sub.connect(subGain);
  subGain.connect(dest);
  sub.start(time);
  sub.stop(time + amp + 0.04);

  const saw = ctx.createOscillator();
  saw.type = "sawtooth";
  saw.frequency.setValueAtTime(Math.max(30, midiToFreq(midi)), time);
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 90 + track.cutoff * 520;
  lp.Q.value = 0.7;
  const drive = shaper(graph, 0.62 + track.drive * 0.38);
  const gain = ctx.createGain();
  adsr(gain.gain, time, amp, 0.28 * vel);
  saw.connect(lp);
  lp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  saw.start(time);
  saw.stop(time + amp + 0.04);

  const send = ctx.createGain();
  adsr(send.gain, time, amp + 0.05, 0.05 * room * vel);
  drive.connect(send);
  send.connect(graph.reverbIn);
  arm(graph, sub, [sub, subGain, saw, lp, drive, gain, send]);
}

function triggerAcidBass(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
) {
  const { ctx } = graph;
  const dest = graph.tracks.bass;
  const amp = Math.max(0.06, dur);
  const osc = ctx.createOscillator();
  osc.type = track.drive > 0.55 ? "square" : "sawtooth";
  const glideT = glide === 0 ? 0 : 0.04 + track.decay * 0.08;
  glideFreq(osc.frequency, time, midi + glide, midi, glideT);
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = 7 + track.cutoff * 8;
  const startF = 900 + track.cutoff * 3400;
  const endF = 140 + track.decay * 220;
  envFreq(lp.frequency, time, amp, startF, endF);
  const drive = shaper(graph, 0.35 + track.drive * 0.55);
  const gain = ctx.createGain();
  adsr(gain.gain, time, amp, 0.3 * vel);
  osc.connect(lp);
  lp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + amp + 0.05);
  arm(graph, osc, [osc, lp, drive, gain]);
}

function triggerTonal(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
  kind: "chord" | "lead",
  room: number,
) {
  const voice = tonalVoice(track.voice);
  const ampLen = Math.max(0.05, dur * (0.28 + track.decay * 0.72));
  if (voice === "screech") {
    triggerScreech(graph, time, midi, ampLen, vel, glide, track, kind, room);
    return;
  }
  if (voice === "industrial") {
    triggerIndustrial(graph, time, midi, ampLen, vel, glide, track, kind, room);
    return;
  }
  if (voice === "acid") {
    triggerAcidTone(graph, time, midi, ampLen, vel, glide, track, kind);
    return;
  }
  if (voice === "fm") {
    triggerFm(graph, time, midi, ampLen, vel, glide, track, kind, room);
    return;
  }
  const { ctx } = graph;
  const dest = graph.tracks[kind];
  const pluck = voice === "pluck";
  const detunes = pluck ? [0, -8] : [-16, -6, 6, 15];
  const mix = ctx.createGain();
  const oscs: OscillatorNode[] = [];
  detunes.forEach((cents, index) => {
    const osc = ctx.createOscillator();
    osc.type = pluck && index === 0 ? "square" : "sawtooth";
    osc.detune.setValueAtTime(cents, time);
    glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : 0.08);
    osc.connect(mix);
    osc.start(time);
    osc.stop(time + ampLen + 0.05);
    oscs.push(osc);
  });
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = pluck ? 280 : 180;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = pluck ? 7 : 0.8;
  const cutoff = (pluck ? 500 : 380) + track.cutoff * (pluck ? 3200 : 4200);
  envFreq(lp.frequency, time, ampLen, cutoff, pluck ? Math.max(240, cutoff * 0.22) : Math.max(280, cutoff * 0.45));
  const drive = shaper(graph, (pluck ? 0.05 : 0.12) + track.drive * (pluck ? 0.25 : 0.55));
  const gain = ctx.createGain();
  const peak = (pluck ? 0.28 : kind === "chord" ? 0.15 : 0.2) * vel;
  adsr(gain.gain, time, ampLen, peak);
  mix.connect(hp);
  hp.connect(lp);
  lp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  const send = ctx.createGain();
  adsr(send.gain, time, ampLen, (pluck ? 0.04 : 0.1) * room * vel);
  drive.connect(send);
  send.connect(graph.reverbIn);
  arm(graph, oscs[0], [...oscs, mix, hp, lp, drive, gain, send]);
}

function triggerScreech(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
  kind: "chord" | "lead",
  room: number,
) {
  const { ctx } = graph;
  const dest = graph.tracks[kind];
  const oscs: OscillatorNode[] = [];
  const mix = ctx.createGain();
  (["sawtooth", "square"] as OscillatorType[]).forEach((type, index) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.detune.setValueAtTime(index === 0 ? -6 : 9, time);
    glideFreq(osc.frequency, time, midi + glide, midi, 0.07 + track.decay * 0.05);
    osc.connect(mix);
    osc.start(time);
    osc.stop(time + dur + 0.05);
    oscs.push(osc);
  });
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 7 + track.cutoff * 5;
  const startF = 280 + track.cutoff * 500;
  const peakF = 1100 + track.cutoff * 2800;
  envFreq(bp.frequency, time, dur, startF, peakF);
  const drive = shaper(graph, 0.55 + track.drive * 0.45);
  const gain = ctx.createGain();
  adsr(gain.gain, time, dur, 0.24 * vel);
  mix.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  const send = ctx.createGain();
  adsr(send.gain, time, dur, 0.16 * room * vel);
  drive.connect(send);
  send.connect(graph.reverbIn);
  arm(graph, oscs[0], [...oscs, mix, bp, drive, gain, send]);
}

function triggerIndustrial(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
  kind: "chord" | "lead",
  room: number,
) {
  const { ctx } = graph;
  const dest = graph.tracks[kind];
  const carrier = ctx.createOscillator();
  carrier.type = "sawtooth";
  const glideSec = glide === 0 ? 0 : 0.05;
  glideFreq(carrier.frequency, time, midi + glide, midi, glideSec);
  const ratio = 1.99 + track.cutoff * 1.35;
  const mod = ctx.createOscillator();
  mod.type = "sine";
  const from = Math.max(1, midiToFreq(midi + glide) * ratio);
  const to = Math.max(1, midiToFreq(midi) * ratio);
  mod.frequency.setValueAtTime(from, time);
  if (Math.abs(from - to) > 1) mod.frequency.exponentialRampToValueAtTime(to, time + Math.max(0.02, glideSec));
  const modDepth = ctx.createGain();
  const depth = 30 + track.drive * 260;
  modDepth.gain.setValueAtTime(depth, time);
  modDepth.gain.exponentialRampToValueAtTime(Math.max(8, depth * 0.22), time + dur);
  mod.connect(modDepth);
  modDepth.connect(carrier.frequency);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 4 + track.cutoff * 4;
  envFreq(bp.frequency, time, dur, 420 + track.cutoff * 400, 1400 + track.cutoff * 2200);
  const drive = shaper(graph, 0.7 + track.drive * 0.3);
  const gain = ctx.createGain();
  adsr(gain.gain, time, dur, (kind === "chord" ? 0.11 : 0.16) * vel);
  carrier.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);

  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const noiseBp = ctx.createBiquadFilter();
  noiseBp.type = "bandpass";
  noiseBp.frequency.value = 900 + track.cutoff * 1600;
  noiseBp.Q.value = 2.5;
  const noiseGain = ctx.createGain();
  adsr(noiseGain.gain, time, Math.min(dur, 0.12), 0.08 * vel);
  src.connect(noiseBp);
  noiseBp.connect(noiseGain);
  noiseGain.connect(drive);

  const send = ctx.createGain();
  adsr(send.gain, time, dur + 0.05, 0.2 * room * vel);
  drive.connect(send);
  send.connect(graph.reverbIn);
  carrier.start(time);
  mod.start(time);
  src.start(time);
  const end = time + dur + 0.05;
  carrier.stop(end);
  mod.stop(end);
  src.stop(end);
  arm(graph, carrier, [carrier, mod, modDepth, bp, drive, gain, src, noiseBp, noiseGain, send]);
}

function triggerAcidTone(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
  kind: "chord" | "lead",
) {
  const { ctx } = graph;
  const dest = graph.tracks[kind];
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  glideFreq(osc.frequency, time, midi + glide, midi, glide === 0 ? 0 : 0.05);
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = 8 + track.cutoff * 7;
  envFreq(lp.frequency, time, dur, 700 + track.cutoff * 3600, 180 + track.decay * 260);
  const drive = shaper(graph, 0.4 + track.drive * 0.5);
  const gain = ctx.createGain();
  adsr(gain.gain, time, dur, (kind === "chord" ? 0.1 : 0.16) * vel);
  osc.connect(lp);
  lp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + dur + 0.04);
  arm(graph, osc, [osc, lp, drive, gain]);
}

function triggerFm(
  graph: Graph,
  time: number,
  midi: number,
  dur: number,
  vel: number,
  glide: number,
  track: TrackState,
  kind: "chord" | "lead",
  room: number,
) {
  const { ctx } = graph;
  const dest = graph.tracks[kind];
  const carrier = ctx.createOscillator();
  carrier.type = "sine";
  const glideSec = glide === 0 ? 0 : 0.06;
  glideFreq(carrier.frequency, time, midi + glide, midi, glideSec);
  const mod = ctx.createOscillator();
  mod.type = "sine";
  const ratio = track.cutoff > 0.55 ? 3.01 : 1.5;
  const from = Math.max(1, midiToFreq(midi + glide) * ratio);
  const to = Math.max(1, midiToFreq(midi) * ratio);
  mod.frequency.setValueAtTime(from, time);
  if (Math.abs(from - to) > 1) mod.frequency.exponentialRampToValueAtTime(to, time + Math.max(0.02, glideSec));
  const depthNode = ctx.createGain();
  const depth = 80 + track.drive * 520;
  depthNode.gain.setValueAtTime(depth, time);
  depthNode.gain.exponentialRampToValueAtTime(20, time + dur);
  mod.connect(depthNode);
  depthNode.connect(carrier.frequency);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 3.5;
  bp.frequency.value = 900 + track.cutoff * 1800;
  const drive = shaper(graph, 0.45 + track.drive * 0.5);
  const gain = ctx.createGain();
  adsr(gain.gain, time, dur, (kind === "chord" ? 0.12 : 0.18) * vel);
  carrier.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(dest);
  const send = ctx.createGain();
  adsr(send.gain, time, dur, 0.14 * room * vel);
  drive.connect(send);
  send.connect(graph.reverbIn);
  carrier.start(time);
  mod.start(time);
  const end = time + dur + 0.04;
  carrier.stop(end);
  mod.stop(end);
  arm(graph, carrier, [carrier, mod, depthNode, bp, drive, gain, send]);
}

function triggerHat(graph: Graph, time: number, open: boolean, vel: number, track: TrackState) {
  const { ctx } = graph;
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 5000 + track.cutoff * 4000;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 8000;
  bp.Q.value = 0.6;
  const gain = ctx.createGain();
  const dur = open ? 0.09 + track.decay * 0.16 : 0.02 + track.decay * 0.045;
  adsr(gain.gain, time, dur, (open ? 0.28 : 0.2) * vel);
  src.connect(hp);
  hp.connect(bp);
  bp.connect(gain);
  gain.connect(graph.tracks.hat);
  src.start(time);
  src.stop(time + dur + 0.02);
  arm(graph, src, [src, hp, bp, gain]);
}

function triggerClap(graph: Graph, time: number, vel: number, track: TrackState, room: number) {
  const { ctx } = graph;
  const bursts = [0, 0.011, 0.022];
  const nodes: AudioNode[] = [];
  let first: AudioBufferSourceNode | null = null;
  const dur = 0.1 + track.decay * 0.12;
  for (const offset of bursts) {
    const src = ctx.createBufferSource();
    src.buffer = noise(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1000 + track.cutoff * 1400;
    bp.Q.value = 0.9;
    const gain = ctx.createGain();
    adsr(gain.gain, time + offset, offset === bursts[2] ? dur : 0.028, 0.32 * vel);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(graph.tracks.clap);
    if (offset === bursts[2]) {
      const send = ctx.createGain();
      adsr(send.gain, time + offset, dur, 0.22 * room * vel);
      bp.connect(send);
      send.connect(graph.reverbIn);
      nodes.push(send);
    }
    src.start(time + offset);
    src.stop(time + offset + dur + 0.02);
    if (!first) first = src;
    nodes.push(src, bp, gain);
  }
  if (first) arm(graph, first, nodes);
}

function triggerRiser(graph: Graph, time: number, dur: number, room: number) {
  const { ctx } = graph;
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(90, time);
  osc.frequency.exponentialRampToValueAtTime(1400, time + dur);
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 5;
  bp.frequency.setValueAtTime(180, time);
  bp.frequency.exponentialRampToValueAtTime(5200, time + dur);
  const drive = shaper(graph, 0.82);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(0.2, time + dur * 0.88);
  gain.gain.linearRampToValueAtTime(0, time + dur);
  const send = ctx.createGain();
  send.gain.value = 0.4 + room * 0.55;
  osc.connect(drive);
  src.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(graph.master);
  gain.connect(send);
  send.connect(graph.reverbIn);
  osc.start(time);
  src.start(time);
  const end = time + dur + 0.02;
  osc.stop(end);
  src.stop(end);
  arm(graph, osc, [osc, src, bp, drive, gain, send]);
}

function triggerSwell(graph: Graph, time: number, dur: number, room: number) {
  const { ctx } = graph;
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 2.6;
  const span = Math.max(0.14, dur);
  bp.frequency.setValueAtTime(260, time);
  bp.frequency.exponentialRampToValueAtTime(3800, time + span);
  const drive = shaper(graph, 0.7);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.exponentialRampToValueAtTime(0.14 + room * 0.14, time + span * 0.9);
  gain.gain.linearRampToValueAtTime(0.0001, time + span);
  const wet = ctx.createGain();
  wet.gain.value = 0.9;
  const dry = ctx.createGain();
  dry.gain.value = 0.18;
  src.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(wet);
  wet.connect(graph.reverbIn);
  gain.connect(dry);
  dry.connect(graph.tracks.kick);
  src.start(time);
  src.stop(time + span + 0.03);
  arm(graph, src, [src, bp, drive, gain, wet, dry]);
}

function triggerImpact(graph: Graph, time: number, room: number) {
  const { ctx } = graph;
  const src = ctx.createBufferSource();
  src.buffer = noise(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.2;
  bp.frequency.setValueAtTime(1600, time);
  bp.frequency.exponentialRampToValueAtTime(180, time + 0.22);
  const drive = shaper(graph, 0.75);
  const gain = ctx.createGain();
  adsr(gain.gain, time, 0.2, 0.16 + room * 0.08);
  src.connect(bp);
  bp.connect(drive);
  drive.connect(gain);
  gain.connect(graph.tracks.kick);
  const send = ctx.createGain();
  adsr(send.gain, time, 0.45, 0.35 + room * 0.3);
  drive.connect(send);
  send.connect(graph.reverbIn);
  const sub = ctx.createOscillator();
  sub.type = "sine";
  sub.frequency.setValueAtTime(92, time);
  sub.frequency.exponentialRampToValueAtTime(36, time + 0.16);
  const subGain = ctx.createGain();
  adsr(subGain.gain, time, 0.22, 0.4);
  sub.connect(subGain);
  subGain.connect(graph.tracks.kick);
  src.start(time);
  sub.start(time);
  src.stop(time + 0.28);
  sub.stop(time + 0.26);
  arm(graph, src, [src, bp, drive, gain, send, sub, subGain]);
}

function glideFreq(param: AudioParam, time: number, fromMidi: number, toMidi: number, glideSec: number) {
  const from = Math.max(1, midiToFreq(fromMidi));
  const to = Math.max(1, midiToFreq(toMidi));
  param.setValueAtTime(from, time);
  if (glideSec > 0.004 && Math.abs(from - to) > 0.5) {
    param.exponentialRampToValueAtTime(to, time + glideSec);
  }
}

function envFreq(param: AudioParam, time: number, dur: number, from: number, to: number) {
  const start = Math.max(30, from);
  const endF = Math.max(30, to);
  const a = Math.min(0.08, Math.max(0.008, dur * 0.28));
  const end = time + Math.max(dur, a + 0.02);
  param.setValueAtTime(start, time);
  param.exponentialRampToValueAtTime(endF, end);
}

function adsr(param: AudioParam, time: number, dur: number, peak: number) {
  const d = Math.max(0.03, dur);
  const attack = Math.min(0.012, d * 0.18);
  const release = Math.min(0.05, d * 0.32);
  const sustain = Math.max(time + attack + 0.004, time + d - release);
  const end = Math.max(sustain + 0.004, time + d);
  const level = Math.max(0, peak);
  param.setValueAtTime(0, time);
  param.linearRampToValueAtTime(level, time + attack);
  param.linearRampToValueAtTime(level, sustain);
  param.linearRampToValueAtTime(0, end);
}

function shaper(graph: Graph, amount: number) {
  const ws = graph.ctx.createWaveShaper();
  const q = Math.max(0, Math.min(8, Math.round(amount * 8)));
  let curve = graph.curves.get(q);
  if (!curve) {
    curve = distortionCurve(q / 8);
    graph.curves.set(q, curve);
  }
  ws.curve = curve as Float32Array<ArrayBuffer>;
  ws.oversample = "2x";
  return ws;
}

function distortionCurve(amount: number) {
  const n = 512;
  const curve = new Float32Array(n);
  const k = 2 + amount * 60;
  for (let i = 0; i < n; i += 1) {
    const x = (i / (n - 1)) * 2 - 1;
    curve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
  }
  return curve;
}

function softClip(amount = 1.35) {
  const n = 1024;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i += 1) {
    const x = (i / (n - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * amount);
  }
  return curve;
}

function plateImpulse(ctx: BaseAudioContext) {
  const cached = plateCache.get(ctx);
  if (cached) return cached;
  const rate = ctx.sampleRate;
  const seconds = 1.15;
  const len = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, len, rate);
  const early = [0.007, 0.013, 0.019, 0.029, 0.041, 0.057];
  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    for (let e = 0; e < early.length; e += 1) {
      const i = Math.floor(early[e] * rate) + ch * 11;
      if (i < len) data[i] += (ch === 0 ? 0.55 : -0.48) * (0.45 + e * 0.06);
    }
    let low = 0;
    for (let i = 0; i < len; i += 1) {
      const t = i / rate;
      const env = Math.exp(-3.1 * t) * (1 - Math.exp(-90 * t));
      const n = Math.random() * 2 - 1;
      const coeff = Math.max(0.05, 0.55 * Math.exp(-1.6 * t));
      low += (n - low) * coeff;
      const flutter = Math.sin(2 * Math.PI * (210 + ch * 37) * t) * Math.exp(-8 * t) * 0.18;
      data[i] += (low + flutter) * env * 0.62;
    }
    let peak = 0.0001;
    for (let i = 0; i < len; i += 1) peak = Math.max(peak, Math.abs(data[i]));
    const gain = 0.85 / peak;
    for (let i = 0; i < len; i += 1) data[i] *= gain;
  }
  plateCache.set(ctx, buffer);
  return buffer;
}

function sidechain(graph: Graph, time: number, grit: number) {
  const amount = clamp01(grit);
  const depth = Math.max(0.05, 0.2 - amount * 0.14);
  const recover = Math.max(0.045, 0.105 - amount * 0.04);
  const ctx = graph.ctx;
  const duckAt = ctx instanceof AudioContext ? Math.max(time, ctx.currentTime) : time;
  try {
    graph.duck.gain.setValueAtTime(depth, duckAt);
    graph.duck.gain.linearRampToValueAtTime(1, duckAt + recover);
  } catch {
    const now = ctx.currentTime;
    graph.duck.gain.cancelScheduledValues(now);
    graph.duck.gain.setValueAtTime(1, now);
  }
}

function kickFlavor(voice: LeadVoice, midi: number): "punch" | "tail" | "metal" {
  if (midi === 37 || voice === "metal") return "metal";
  if (voice === "tail") return "tail";
  return "punch";
}

function tonalVoice(voice: LeadVoice): "supersaw" | "screech" | "pluck" | "industrial" | "acid" | "fm" {
  if (voice === "screech" || voice === "pluck" || voice === "industrial" || voice === "acid" || voice === "fm") {
    return voice;
  }
  return "supersaw";
}

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

function noise(ctx: BaseAudioContext) {
  let buffer = noiseCache.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    noiseCache.set(ctx, buffer);
  }
  return buffer;
}

function arm(graph: Graph, source: AudioScheduledSourceNode, nodes: AudioNode[]) {
  graph.sources.push(source);
  source.onended = () => {
    const index = graph.sources.indexOf(source);
    if (index >= 0) graph.sources.splice(index, 1);
    for (const node of nodes) {
      try {
        node.disconnect();
      } catch {
        /* already stopped */
      }
    }
  };
}

function stopSources(graph: Graph) {
  const when = graph.ctx.currentTime;
  for (const source of graph.sources.splice(0)) {
    try {
      source.stop(when + 0.01);
    } catch {
      /* already stopped */
    }
  }
}
