import type { Quality, ScaleId } from "@/lib/music/theory";

export const TRACK_IDS = ["kick", "bass", "chord", "lead", "hat", "clap"] as const;
export type TrackId = (typeof TRACK_IDS)[number];

export type LeadVoice =
  | "supersaw"
  | "screech"
  | "pluck"
  | "industrial"
  | "acid"
  | "fm"
  | "rumble"
  | "punch"
  | "tail"
  | "metal";

export type LeadStep = { degree: number; octave: number } | null;

export type ChordStep = {
  id: string;
  degree: number | null;
  root: number;
  quality: Quality;
  beats: number;
  inversion: number;
  octave: number;
  lockQuality: boolean;
};

export type TrackState = {
  pattern: string;
  volume: number;
  mute: boolean;
  cutoff: number;
  drive: number;
  decay: number;
  voice: LeadVoice;
};

export type Project = {
  id: string;
  name: string;
  bpm: number;
  root: number;
  scale: ScaleId;
  loop: boolean;
  master: number;
  room: number;
  grit: number;
  bassOctave: number;
  steps: ChordStep[];
  tracks: Record<TrackId, TrackState>;
  lead: LeadStep[];
  soloStepId: string | null;
};

export type Hit = {
  track: TrackId;
  midi: number;
  offsetBeats: number;
  durBeats: number;
  velocity: number;
  glideSemis: number;
};

export type PanelId = "edit" | "patterns" | "lead" | "mix" | "export";
