import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { applyPreset, PRESETS, surpriseSteps } from "@/lib/music/presets";
import {
  blankProject,
  clampBpm,
  factoryProject,
  makeStep,
  normalizeProject,
  uid,
} from "@/lib/music/project";
import type { LeadStep, LeadVoice, PanelId, Project, TrackId } from "@/lib/music/types";
import { TRACK_IDS } from "@/lib/music/types";
import type { Quality, ScaleId } from "@/lib/music/theory";
import { degreeRoot, diatonicQuality } from "@/lib/music/theory";

const memoryStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

type DawStore = {
  projects: Project[];
  activeId: string;
  selectedStepId: string | null;
  panel: PanelId;
  past: Project[];
  current: () => Project;
  commit: (mut: (project: Project) => Project) => void;
  patch: (mut: (project: Project) => Project) => void;
  undo: () => void;
  selectStep: (id: string) => void;
  setPanel: (panel: PanelId) => void;
  setBpm: (bpm: number) => void;
  setLoop: (loop: boolean) => void;
  setKey: (root: number) => void;
  setScale: (scale: ScaleId) => void;
  setMaster: (master: number) => void;
  setRoom: (room: number) => void;
  setGrit: (grit: number) => void;
  setBassOctave: (octave: number) => void;
  setTrack: (id: TrackId, partial: Partial<Project["tracks"][TrackId]>) => void;
  setDegree: (id: string, degree: number) => void;
  setQuality: (id: string, quality: Quality) => void;
  setBeats: (id: string, beats: number) => void;
  setInversion: (id: string, inversion: number) => void;
  setOctave: (id: string, octave: number) => void;
  setChromatic: (id: string, root: number) => void;
  moveStep: (id: string, dir: -1 | 1) => void;
  duplicateStep: (id: string) => void;
  deleteStep: (id: string) => void;
  addStep: () => void;
  soloStep: (id: string | null) => void;
  paintLead: (index: number, step: LeadStep) => void;
  clearLead: () => void;
  loadHook: () => void;
  applyPresetId: (id: string) => void;
  surprise: () => void;
  rename: (name: string) => void;
  newProject: () => void;
  duplicateProject: () => void;
  deleteProject: () => void;
  switchProject: (id: string) => void;
};

function replaceAt(projects: Project[], next: Project): Project[] {
  return projects.map((project) => (project.id === next.id ? next : project));
}

export const useDaw = create<DawStore>()(
  persist(
    (set, get) => {
      const seed = factoryProject();
      const write = (next: Project, history: boolean) => {
        const current = normalizeProject(get().projects.find((p) => p.id === get().activeId) ?? next);
        set({
          projects: replaceAt(get().projects, next),
          activeId: next.id,
          past: history ? [...get().past, current].slice(-30) : get().past,
          selectedStepId: next.steps.some((s) => s.id === get().selectedStepId)
            ? get().selectedStepId
            : (next.steps[0]?.id ?? null),
        });
      };
      return {
        projects: [seed],
        activeId: seed.id,
        selectedStepId: seed.steps[0]?.id ?? null,
        panel: "edit",
        past: [],
        current: () => normalizeProject(get().projects.find((p) => p.id === get().activeId) ?? get().projects[0]),
        commit: (mut) => write(mut(get().current()), true),
        patch: (mut) => write(mut(get().current()), false),
        undo: () => {
          const past = get().past;
          const prev = past[past.length - 1];
          if (!prev) return;
          set({
            projects: replaceAt(get().projects, prev),
            activeId: prev.id,
            past: past.slice(0, -1),
            selectedStepId: prev.steps.some((s) => s.id === get().selectedStepId)
              ? get().selectedStepId
              : (prev.steps[0]?.id ?? null),
          });
        },
        selectStep: (id) => set({ selectedStepId: id }),
        setPanel: (panel) => set({ panel }),
        setBpm: (bpm) => get().patch((p) => ({ ...p, bpm: clampBpm(bpm) })),
        setLoop: (loop) => get().patch((p) => ({ ...p, loop })),
        setKey: (root) => get().commit((p) => ({ ...p, root: ((root % 12) + 12) % 12 })),
        setScale: (scale) => get().commit((p) => ({ ...p, scale })),
        setMaster: (master) => get().patch((p) => ({ ...p, master })),
        setRoom: (room) => get().patch((p) => ({ ...p, room: Math.min(1, Math.max(0, room)) })),
        setGrit: (grit) => get().patch((p) => ({ ...p, grit: Math.min(1, Math.max(0, grit)) })),
        setBassOctave: (octave) => get().commit((p) => ({ ...p, bassOctave: octave })),
        setTrack: (id, partial) =>
          get().patch((p) => ({
            ...p,
            tracks: { ...p.tracks, [id]: { ...p.tracks[id], ...partial } },
          })),
        setDegree: (id, degree) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) =>
              step.id === id
                ? {
                    ...step,
                    degree,
                    root: degreeRoot(p.root, p.scale, degree),
                    quality: diatonicQuality(p.root, p.scale, degree),
                    lockQuality: false,
                  }
                : step,
            ),
          })),
        setQuality: (id, quality) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) => (step.id === id ? { ...step, quality, lockQuality: true } : step)),
          })),
        setBeats: (id, beats) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) => (step.id === id ? { ...step, beats } : step)),
          })),
        setInversion: (id, inversion) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) => (step.id === id ? { ...step, inversion } : step)),
          })),
        setOctave: (id, octave) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) => (step.id === id ? { ...step, octave } : step)),
          })),
        setChromatic: (id, root) =>
          get().commit((p) => ({
            ...p,
            steps: p.steps.map((step) =>
              step.id === id ? { ...step, degree: null, root: ((root % 12) + 12) % 12, lockQuality: true } : step,
            ),
          })),
        moveStep: (id, dir) =>
          get().commit((p) => {
            const steps = p.steps.slice();
            const index = steps.findIndex((s) => s.id === id);
            const next = index + dir;
            if (index < 0 || next < 0 || next >= steps.length) return p;
            const [item] = steps.splice(index, 1);
            steps.splice(next, 0, item);
            return { ...p, steps };
          }),
        duplicateStep: (id) =>
          get().commit((p) => {
            const index = p.steps.findIndex((s) => s.id === id);
            if (index < 0) return p;
            const steps = p.steps.slice();
            steps.splice(index + 1, 0, { ...steps[index], id: uid() });
            return { ...p, steps };
          }),
        deleteStep: (id) =>
          get().commit((p) => {
            if (p.steps.length < 2) return p;
            return {
              ...p,
              steps: p.steps.filter((s) => s.id !== id),
              soloStepId: p.soloStepId === id ? null : p.soloStepId,
            };
          }),
        addStep: () =>
          get().commit((p) => ({
            ...p,
            steps: [...p.steps, makeStep(0, p.root, p.scale, 4)],
          })),
        soloStep: (id) => get().commit((p) => ({ ...p, soloStepId: p.soloStepId === id ? null : id })),
        paintLead: (index, step) =>
          get().commit((p) => {
            const lead = p.lead.slice();
            lead[index] = step;
            return { ...p, lead };
          }),
        clearLead: () => get().commit((p) => ({ ...p, lead: Array.from({ length: 16 }, () => null) })),
        loadHook: () => get().commit((p) => ({ ...p, lead: factoryProject().lead })),
        applyPresetId: (id) => {
          const preset = PRESETS.find((item) => item.id === id);
          if (!preset) return;
          get().commit((p) => applyPreset(p, preset));
        },
        surprise: () => get().commit((p) => ({ ...p, steps: surpriseSteps(p, p.steps.length), soloStepId: null })),
        rename: (name) => get().patch((p) => ({ ...p, name: name.slice(0, 48) })),
        newProject: () => {
          const project = blankProject();
          set({
            projects: [...get().projects, project],
            activeId: project.id,
            selectedStepId: project.steps[0]?.id ?? null,
            past: [],
          });
        },
        duplicateProject: () => {
          const copy = { ...get().current(), id: uid(), name: `${get().current().name} copia` };
          set({
            projects: [...get().projects, copy],
            activeId: copy.id,
            selectedStepId: copy.steps[0]?.id ?? null,
            past: [],
          });
        },
        deleteProject: () => {
          const { projects, activeId } = get();
          if (projects.length < 2) return;
          const next = projects.filter((p) => p.id !== activeId);
          set({
            projects: next,
            activeId: next[0].id,
            selectedStepId: next[0].steps[0]?.id ?? null,
            past: [],
          });
        },
        switchProject: (id) => {
          const project = get().projects.find((p) => p.id === id);
          if (!project) return;
          set({ activeId: id, selectedStepId: project.steps[0]?.id ?? null, past: [] });
        },
      };
    },
    {
      name: "meow-daw-v1",
      skipHydration: true,
      storage: createJSONStorage(() => (typeof window === "undefined" ? memoryStorage : localStorage)),
      partialize: (state) => ({
        projects: state.projects,
        activeId: state.activeId,
        selectedStepId: state.selectedStepId,
        panel: state.panel,
      }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<Pick<DawStore, "projects" | "activeId" | "selectedStepId" | "panel">>;
        const projects = (saved.projects?.length ? saved.projects : current.projects).map((p) =>
          normalizeProject(p),
        );
        const activeId = projects.some((p) => p.id === saved.activeId) ? saved.activeId! : projects[0].id;
        const active = projects.find((p) => p.id === activeId) ?? projects[0];
        const selected = active.steps.some((s) => s.id === saved.selectedStepId)
          ? saved.selectedStepId!
          : (active.steps[0]?.id ?? null);
        return {
          ...current,
          projects,
          activeId,
          selectedStepId: selected,
          panel: saved.panel ?? current.panel,
        };
      },
    },
  ),
);

export const TRACK_META: Record<
  TrackId,
  { label: string; hint: string; knobs: { key: "cutoff" | "drive" | "decay"; label: string }[] }
> = {
  kick: {
    label: "Bombo",
    hint: "Hardstyle con pitch, drop con cola en la sala, o industrial corto.",
    knobs: [
      { key: "drive", label: "Distorsión" },
      { key: "decay", label: "Cola" },
      { key: "cutoff", label: "Punch" },
    ],
  },
  bass: {
    label: "Bajo",
    hint: "Reverse que cae, rumble en 16avos o línea ácida.",
    knobs: [
      { key: "drive", label: "Distorsión" },
      { key: "cutoff", label: "Corte" },
      { key: "decay", label: "Glide" },
    ],
  },
  chord: {
    label: "Acordes",
    hint: "Supersaw, stab industrial, ácido o screech. El offbeat deja el uno al kick.",
    knobs: [
      { key: "drive", label: "Drive" },
      { key: "cutoff", label: "Corte" },
      { key: "decay", label: "Decay" },
    ],
  },
  lead: {
    label: "Lead",
    hint: "Supersaw, screech, industrial, ácido o FM. La secuencia sigue la escala.",
    knobs: [
      { key: "drive", label: "Drive" },
      { key: "cutoff", label: "Corte" },
      { key: "decay", label: "Decay" },
    ],
  },
  hat: {
    label: "Hi-hat",
    hint: "Ruido corto, arriba del bombo.",
    knobs: [
      { key: "cutoff", label: "Brillo" },
      { key: "decay", label: "Largo" },
      { key: "drive", label: "Aire" },
    ],
  },
  clap: {
    label: "Clap",
    hint: "Palmada en el 2 y el 4.",
    knobs: [
      { key: "cutoff", label: "Tono" },
      { key: "decay", label: "Cola" },
      { key: "drive", label: "Cuerpo" },
    ],
  },
};

export const PATTERN_OPTIONS: Record<TrackId, { id: string; label: string }[]> = {
  kick: [
    { id: "four", label: "4/4" },
    { id: "drop", label: "Drop" },
    { id: "stutter", label: "Stutter" },
    { id: "half", label: "Medio" },
    { id: "break", label: "Break" },
    { id: "offbeat", label: "&" },
    { id: "off", label: "Off" },
  ],
  bass: [
    { id: "reverse", label: "Reverse" },
    { id: "rumble", label: "Rumble" },
    { id: "acid", label: "Ácido" },
    { id: "offbeat", label: "Offbeat" },
    { id: "rolling", label: "Roll" },
    { id: "sustain", label: "Sostenido" },
    { id: "octave", label: "Octavas" },
    { id: "off", label: "Off" },
  ],
  chord: [
    { id: "block", label: "Bloque" },
    { id: "stab", label: "Stab" },
    { id: "offbeat", label: "Offbeat" },
    { id: "strum", label: "Rasgueo" },
    { id: "arpup", label: "Arp ↑" },
    { id: "arpdown", label: "Arp ↓" },
    { id: "arpud", label: "Arp ↕" },
    { id: "gate", label: "Gate" },
    { id: "off", label: "Off" },
  ],
  lead: [
    { id: "seq", label: "Secuencia" },
    { id: "arp", label: "Arpegio" },
    { id: "stab", label: "Stab" },
    { id: "off", label: "Off" },
  ],
  hat: [
    { id: "eighth", label: "8vos" },
    { id: "sixteenth", label: "16vos" },
    { id: "roll", label: "Roll" },
    { id: "offbeat", label: "&" },
    { id: "off", label: "Off" },
  ],
  clap: [
    { id: "back", label: "2 y 4" },
    { id: "push", label: "Industrial" },
    { id: "off", label: "Off" },
  ],
};

export const VOICE_OPTIONS: Record<TrackId, { id: LeadVoice; label: string }[]> = {
  kick: [
    { id: "punch", label: "Hardstyle" },
    { id: "tail", label: "Drop + sala" },
    { id: "metal", label: "Industrial" },
  ],
  bass: [
    { id: "supersaw", label: "Reverse" },
    { id: "rumble", label: "Rumble" },
    { id: "acid", label: "Ácido" },
  ],
  chord: [
    { id: "supersaw", label: "Supersaw" },
    { id: "industrial", label: "Industrial" },
    { id: "acid", label: "Ácido" },
    { id: "screech", label: "Screech" },
    { id: "fm", label: "FM" },
  ],
  lead: [
    { id: "supersaw", label: "Supersaw" },
    { id: "screech", label: "Screech" },
    { id: "industrial", label: "Industrial" },
    { id: "acid", label: "Ácido" },
    { id: "fm", label: "FM" },
    { id: "pluck", label: "Pluck" },
  ],
  hat: [],
  clap: [],
};

export { TRACK_IDS };
