import { makeStep } from "@/lib/music/project";
import type { ChordStep, LeadVoice, Project, TrackId } from "@/lib/music/types";
import { diatonicQuality, type Quality, type ScaleId } from "@/lib/music/theory";

type PresetStep = {
  degree: number;
  beats: number;
  quality?: Quality;
  inversion?: number;
  octave?: number;
};

export type Preset = {
  id: string;
  group: "cancion" | "hardstyle" | "techno";
  name: string;
  blurb: string;
  scale: ScaleId;
  bpm?: number;
  steps: PresetStep[];
  patterns?: Partial<Record<TrackId, string>>;
  leadVoice?: LeadVoice;
  voices?: Partial<Record<TrackId, LeadVoice>>;
  room?: number;
  grit?: number;
};

const SONG = {
  kick: "half",
  bass: "sustain",
  chord: "strum",
  lead: "arp",
  hat: "eighth",
  clap: "off",
} as const;

const HS = {
  kick: "four",
  bass: "reverse",
  chord: "offbeat",
  lead: "seq",
  hat: "eighth",
  clap: "back",
} as const;

const GROUP_MIX: Record<Preset["group"], { room: number; grit: number }> = {
  cancion: { room: 0.12, grit: 0.1 },
  hardstyle: { room: 0.52, grit: 0.66 },
  techno: { room: 0.3, grit: 0.84 },
};

export const PRESETS: Preset[] = [
  {
    id: "axis",
    group: "cancion",
    name: "I–V–vi–IV",
    blurb: "El eje. Estribillos que siempre cierran.",
    scale: "major",
    bpm: 98,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 4, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 3, beats: 4 },
    ],
    patterns: SONG,
    leadVoice: "pluck",
  },
  {
    id: "sensitive",
    group: "cancion",
    name: "vi–IV–I–V",
    blurb: "Empieza en el relativo. Más íntima.",
    scale: "major",
    bpm: 92,
    steps: [
      { degree: 5, beats: 4 },
      { degree: 3, beats: 4 },
      { degree: 0, beats: 4 },
      { degree: 4, beats: 4 },
    ],
    patterns: SONG,
    leadVoice: "pluck",
  },
  {
    id: "fifties",
    group: "cancion",
    name: "I–vi–IV–V",
    blurb: "Cadencia clásica de canción.",
    scale: "major",
    bpm: 104,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 3, beats: 4 },
      { degree: 4, beats: 4 },
    ],
    patterns: { ...SONG, chord: "stab" },
    leadVoice: "pluck",
  },
  {
    id: "twofive",
    group: "cancion",
    name: "ii–V–I",
    blurb: "Resolución corta para un puente.",
    scale: "major",
    bpm: 110,
    steps: [
      { degree: 1, beats: 4 },
      { degree: 4, beats: 4 },
      { degree: 0, beats: 8 },
    ],
    patterns: { ...SONG, chord: "block", kick: "off" },
    leadVoice: "pluck",
  },
  {
    id: "andalus",
    group: "cancion",
    name: "i–VII–VI–V",
    blurb: "Andaluza. El V queda mayor.",
    scale: "minor",
    bpm: 96,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 6, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 4, beats: 4, quality: "maj" },
    ],
    patterns: { ...SONG, chord: "strum" },
    leadVoice: "pluck",
  },
  {
    id: "canon",
    group: "cancion",
    name: "Canon",
    blurb: "Ocho acordes, dos tiempos cada uno.",
    scale: "major",
    bpm: 86,
    steps: [
      { degree: 0, beats: 2 },
      { degree: 4, beats: 2 },
      { degree: 5, beats: 2 },
      { degree: 2, beats: 2 },
      { degree: 3, beats: 2 },
      { degree: 0, beats: 2 },
      { degree: 3, beats: 2 },
      { degree: 4, beats: 2 },
    ],
    patterns: { ...SONG, kick: "off", chord: "block" },
    leadVoice: "supersaw",
  },
  {
    id: "hs-loop",
    group: "hardstyle",
    name: "i–VI–VII–i",
    blurb: "Loop eufórico. Reverse en el contratiempo.",
    scale: "minor",
    bpm: 150,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 6, beats: 4 },
      { degree: 0, beats: 4 },
    ],
    patterns: HS,
    leadVoice: "supersaw",
  },
  {
    id: "hs-epic",
    group: "hardstyle",
    name: "i–v–VI–VII",
    blurb: "Sube de tensión y no resuelve del todo.",
    scale: "minor",
    bpm: 150,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 4, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 6, beats: 4 },
    ],
    patterns: { ...HS, lead: "stab" },
    leadVoice: "screech",
  },
  {
    id: "hs-power",
    group: "hardstyle",
    name: "Quintas i–VII–VI",
    blurb: "Power chords. Deja hueco al kick.",
    scale: "minor",
    bpm: 155,
    steps: [
      { degree: 0, beats: 4, quality: "5" },
      { degree: 6, beats: 4, quality: "5" },
      { degree: 5, beats: 4, quality: "5" },
      { degree: 6, beats: 2, quality: "5" },
      { degree: 0, beats: 2, quality: "5" },
    ],
    patterns: { ...HS, chord: "stab", lead: "stab" },
    leadVoice: "screech",
  },
  {
    id: "hs-dom",
    group: "hardstyle",
    name: "i–VI–III–VII",
    blurb: "Colores mayores dentro del menor.",
    scale: "minor",
    bpm: 148,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 2, beats: 4 },
      { degree: 6, beats: 4 },
    ],
    patterns: { ...HS, chord: "gate" },
    leadVoice: "supersaw",
  },
  {
    id: "hs-dark",
    group: "hardstyle",
    name: "i–bII–bVI–bVII",
    blurb: "Frigia. Rawstyle, más oscuro.",
    scale: "phrygian",
    bpm: 158,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 1, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 6, beats: 4 },
    ],
    patterns: { ...HS, hat: "sixteenth", lead: "stab" },
    leadVoice: "screech",
  },
  {
    id: "hs-drive",
    group: "hardstyle",
    name: "i–iv–VI–V",
    blurb: "El V mayor empuja el drop.",
    scale: "harmonic",
    bpm: 150,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 3, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 4, beats: 4 },
    ],
    patterns: { ...HS, bass: "octave" },
    leadVoice: "screech",
  },
  {
    id: "hs-drop",
    group: "hardstyle",
    name: "Drop con sala",
    blurb: "Hueco, swell y kick con cola. El golpe entra en el uno.",
    scale: "minor",
    bpm: 150,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 6, beats: 4 },
      { degree: 0, beats: 4 },
    ],
    patterns: { ...HS, kick: "drop", chord: "offbeat", lead: "stab" },
    leadVoice: "screech",
    voices: { kick: "tail", chord: "supersaw", bass: "supersaw" },
    room: 0.78,
    grit: 0.74,
  },
  {
    id: "hs-tail",
    group: "hardstyle",
    name: "Kick largo",
    blurb: "4/4 con reverberación sucia en cada bombo.",
    scale: "harmonic",
    bpm: 152,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 5, beats: 4 },
      { degree: 3, beats: 4 },
      { degree: 6, beats: 4 },
    ],
    patterns: { ...HS, kick: "four", lead: "stab", hat: "offbeat" },
    leadVoice: "screech",
    voices: { kick: "tail" },
    room: 0.86,
    grit: 0.68,
  },
  {
    id: "ht-rumble",
    group: "techno",
    name: "Rumble industrial",
    blurb: "Kick metálico, bajo en 16avos y stabs de chapa.",
    scale: "phrygian",
    bpm: 146,
    steps: [
      { degree: 0, beats: 8 },
      { degree: 1, beats: 8 },
    ],
    patterns: {
      kick: "four",
      bass: "rumble",
      chord: "offbeat",
      lead: "stab",
      hat: "roll",
      clap: "push",
    },
    voices: { kick: "metal", bass: "rumble", chord: "industrial", lead: "industrial" },
    room: 0.36,
    grit: 0.9,
  },
  {
    id: "ht-acid",
    group: "techno",
    name: "Ácido de nave",
    blurb: "Línea resonante, FM arriba y hats en roll.",
    scale: "minor",
    bpm: 142,
    steps: [
      { degree: 0, beats: 4 },
      { degree: 0, beats: 4 },
      { degree: 3, beats: 4 },
      { degree: 5, beats: 4 },
    ],
    patterns: {
      kick: "stutter",
      bass: "acid",
      chord: "stab",
      lead: "seq",
      hat: "roll",
      clap: "off",
    },
    voices: { kick: "metal", bass: "acid", chord: "acid", lead: "fm" },
    room: 0.28,
    grit: 0.82,
  },
  {
    id: "ht-warehouse",
    group: "techno",
    name: "Warehouse",
    blurb: "Hard techno seco. Distorsión al límite, poca sala.",
    scale: "minor",
    bpm: 150,
    steps: [
      { degree: 0, beats: 4, quality: "5" },
      { degree: 1, beats: 4, quality: "5" },
      { degree: 0, beats: 4, quality: "5" },
      { degree: 6, beats: 4, quality: "5" },
    ],
    patterns: {
      kick: "stutter",
      bass: "rumble",
      chord: "gate",
      lead: "stab",
      hat: "sixteenth",
      clap: "push",
    },
    voices: { kick: "metal", bass: "rumble", chord: "industrial", lead: "fm" },
    room: 0.16,
    grit: 0.94,
  },
];

export function applyPreset(project: Project, preset: Preset): Project {
  const steps: ChordStep[] = preset.steps.map((s) => {
    const step = makeStep(s.degree, project.root, preset.scale, s.beats, s.quality);
    return {
      ...step,
      inversion: s.inversion ?? 0,
      octave: s.octave ?? 4,
    };
  });
  const tracks = { ...project.tracks };
  for (const id of Object.keys(tracks) as TrackId[]) {
    const pattern = preset.patterns?.[id];
    tracks[id] = { ...tracks[id] };
    if (pattern) tracks[id] = { ...tracks[id], pattern };
  }
  if (preset.voices) {
    for (const id of Object.keys(preset.voices) as TrackId[]) {
      const voice = preset.voices[id];
      if (voice) tracks[id] = { ...tracks[id], voice };
    }
  }
  if (preset.leadVoice) tracks.lead = { ...tracks.lead, voice: preset.leadVoice };
  const mix = GROUP_MIX[preset.group];
  return {
    ...project,
    scale: preset.scale,
    bpm: preset.bpm ?? project.bpm,
    steps,
    tracks,
    soloStepId: null,
    room: preset.room ?? mix.room,
    grit: preset.grit ?? mix.grit,
  };
}

export function surpriseSteps(project: Project, count = 4): ChordStep[] {
  const length = Math.min(8, Math.max(4, count));
  const degrees: number[] = [0];
  const safe = [0, 2, 3, 4, 5, 6].filter((d) => diatonicQuality(project.root, project.scale, d) !== "dim");
  const pool = safe.length ? safe : [0, 3, 4, 5];
  for (let i = 1; i < length - 1; i += 1) {
    const options = pool.filter((d) => d !== degrees[i - 1]);
    degrees.push(options[Math.floor(Math.random() * options.length)] ?? 0);
  }
  const endings = [0, 4, 5].filter((d) => pool.includes(d) && d !== degrees[degrees.length - 1]);
  const endPool = endings.length ? endings : [0];
  degrees.push(endPool[Math.floor(Math.random() * endPool.length)] ?? 0);
  return degrees.map((degree) => makeStep(degree, project.root, project.scale, 4));
}
