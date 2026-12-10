import type { ChordStep, LeadStep, LeadVoice, Project, TrackId, TrackState } from "@/lib/music/types";
import { TRACK_IDS } from "@/lib/music/types";
import {
  degreeRoot,
  diatonicQuality,
  type Quality,
  type ScaleId,
} from "@/lib/music/theory";

export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2, 10);
}

export function defaultLead(): LeadStep[] {
  const d = (degree: number, octave = 0): LeadStep => ({ degree, octave });
  return [
    d(0),
    null,
    d(2),
    null,
    d(3),
    null,
    d(4),
    d(2),
    d(0),
    null,
    d(0, 1),
    null,
    d(4),
    null,
    d(3),
    d(2),
  ];
}

function track(
  pattern: string,
  volume: number,
  cutoff: number,
  drive: number,
  decay: number,
  voice: TrackState["voice"] = "supersaw",
): TrackState {
  return { pattern, volume, mute: false, cutoff, drive, decay, voice };
}

export function hardstyleTracks(): Record<TrackId, TrackState> {
  return {
    kick: track("four", 0.96, 0.72, 0.82, 0.62, "punch"),
    bass: track("reverse", 0.74, 0.48, 0.86, 0.3, "supersaw"),
    chord: track("offbeat", 0.52, 0.64, 0.55, 0.48, "supersaw"),
    lead: track("stab", 0.44, 0.74, 0.62, 0.36, "screech"),
    hat: track("eighth", 0.32, 0.78, 0.16, 0.28),
    clap: track("back", 0.46, 0.55, 0.28, 0.36),
  };
}

export function songTracks(): Record<TrackId, TrackState> {
  return {
    kick: track("half", 0.66, 0.4, 0.22, 0.45, "punch"),
    bass: track("sustain", 0.62, 0.28, 0.12, 0.5, "supersaw"),
    chord: track("strum", 0.7, 0.48, 0.08, 0.72, "supersaw"),
    lead: track("arp", 0.42, 0.58, 0.05, 0.55, "pluck"),
    hat: track("eighth", 0.22, 0.6, 0.02, 0.3),
    clap: track("off", 0.4, 0.5, 0.1, 0.4),
  };
}

export function makeStep(
  degree: number | null,
  root: number,
  scale: ScaleId,
  beats = 4,
  quality?: Quality,
): ChordStep {
  const resolvedQuality =
    quality ?? (degree === null ? "maj" : diatonicQuality(root, scale, degree));
  return {
    id: uid(),
    degree,
    root: degree === null ? root : degreeRoot(root, scale, degree),
    quality: resolvedQuality,
    beats,
    inversion: 0,
    octave: 4,
    lockQuality: Boolean(quality),
  };
}

export function factoryProject(): Project {
  const root = 5;
  const scale: ScaleId = "minor";
  return {
    id: "reverse-fm",
    name: "Reverse en Fm",
    bpm: 150,
    root,
    scale,
    loop: true,
    master: 0.74,
    room: 0.58,
    grit: 0.7,
    bassOctave: 2,
    steps: [0, 5, 6, 0].map((degree) => makeStep(degree, root, scale, 4)),
    tracks: hardstyleTracks(),
    lead: defaultLead(),
    soloStepId: null,
  };
}

export function blankProject(): Project {
  const root = 0;
  const scale: ScaleId = "major";
  return {
    id: uid(),
    name: "Idea nueva",
    bpm: 100,
    root,
    scale,
    loop: true,
    master: 0.82,
    room: 0.12,
    grit: 0.1,
    bassOctave: 2,
    steps: [0, 4, 5, 3].map((degree) => makeStep(degree, root, scale, 4)),
    tracks: songTracks(),
    lead: defaultLead().map((step, i) => (i % 4 === 0 ? step : null)),
    soloStepId: null,
  };
}

export function normalizeProject(input: Partial<Project> | undefined): Project {
  const base = factoryProject();
  if (!input) return base;
  const tracks = { ...base.tracks };
  for (const id of TRACK_IDS) {
    tracks[id] = sanitizeTrack(id, { ...base.tracks[id], ...input.tracks?.[id] });
  }
  const steps = input.steps?.length ? input.steps.map((s) => ({ ...s })) : base.steps;
  const lead = input.lead?.length === 16 ? input.lead.slice() : base.lead;
  return {
    ...base,
    ...input,
    id: input.id || base.id,
    name: input.name || base.name,
    bpm: clampBpm(input.bpm ?? base.bpm),
    root: ((input.root ?? base.root) % 12 + 12) % 12,
    scale: input.scale ?? base.scale,
    loop: input.loop ?? true,
    master: clamp01(input.master ?? base.master),
    room: clamp01(input.room ?? base.room),
    grit: clamp01(input.grit ?? base.grit),
    bassOctave: input.bassOctave === 1 ? 1 : input.bassOctave === 3 ? 3 : 2,
    steps,
    tracks,
    lead,
    soloStepId: input.soloStepId && steps.some((s) => s.id === input.soloStepId) ? input.soloStepId : null,
  };
}

function clamp01(n: number): number {
  if (Number.isNaN(n)) return 0.8;
  return Math.min(1, Math.max(0, n));
}

const KICK_VOICES: LeadVoice[] = ["punch", "tail", "metal"];
const BASS_VOICES: LeadVoice[] = ["supersaw", "rumble", "acid"];
const TONE_VOICES: LeadVoice[] = ["supersaw", "screech", "pluck", "industrial", "acid", "fm"];

function sanitizeTrack(id: TrackId, trackState: TrackState): TrackState {
  return { ...trackState, voice: validVoice(id, trackState.voice) };
}

function validVoice(id: TrackId, voice: LeadVoice): LeadVoice {
  if (id === "kick") return KICK_VOICES.includes(voice) ? voice : "punch";
  if (id === "bass") return BASS_VOICES.includes(voice) ? voice : "supersaw";
  if (id === "hat" || id === "clap") return voice;
  return TONE_VOICES.includes(voice) ? voice : "supersaw";
}

export function clampBpm(n: number): number {
  if (!Number.isFinite(n)) return 150;
  return Math.min(200, Math.max(70, Math.round(n)));
}

export function activeSteps(project: Project): ChordStep[] {
  if (project.soloStepId) {
    const solo = project.steps.find((s) => s.id === project.soloStepId);
    if (solo) return [solo];
  }
  return project.steps.length ? project.steps : factoryProject().steps;
}

export function totalBeats(steps: ChordStep[]): number {
  return steps.reduce((sum, step) => sum + step.beats, 0) || 4;
}

export function loopSixteenths(project: Project): number {
  return Math.max(1, Math.round(totalBeats(activeSteps(project)) * 4));
}

export type ResolvedChord = {
  root: number;
  quality: Quality;
  degree: number | null;
};

export function resolveStep(step: ChordStep, project: Pick<Project, "root" | "scale">): ResolvedChord {
  if (step.degree === null) {
    return { root: ((step.root % 12) + 12) % 12, quality: step.quality, degree: null };
  }
  const degree = ((step.degree % 7) + 7) % 7;
  return {
    degree,
    root: degreeRoot(project.root, project.scale, degree),
    quality: step.lockQuality ? step.quality : diatonicQuality(project.root, project.scale, degree),
  };
}

export function stepAtSixteenth(project: Project, index16: number): { step: ChordStep; index: number; local16: number } {
  const steps = activeSteps(project);
  const loop16 = Math.max(1, Math.round(totalBeats(steps) * 4));
  let i = ((index16 % loop16) + loop16) % loop16;
  let acc = 0;
  for (let s = 0; s < steps.length; s += 1) {
    const len = Math.max(1, Math.round(steps[s].beats * 4));
    if (i < acc + len) return { step: steps[s], index: s, local16: i - acc };
    acc += len;
  }
  return { step: steps[0], index: 0, local16: 0 };
}
