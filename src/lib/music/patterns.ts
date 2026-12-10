import { activeSteps, resolveStep, totalBeats } from "@/lib/music/project";
import type { Hit, Project } from "@/lib/music/types";
import { chordNotes, degreeRoot, midiFromPc } from "@/lib/music/theory";

function arpIndex(step: number, count: number, mode: "up" | "down" | "ud"): number {
  if (count <= 1) return 0;
  if (mode === "up") return step % count;
  if (mode === "down") return count - 1 - (step % count);
  const cycle = count * 2 - 2;
  const p = ((step % cycle) + cycle) % cycle;
  return p < count ? p : cycle - p;
}

export function hitsForSlice(project: Project, index16: number): Hit[] {
  const steps = activeSteps(project);
  const loop16 = Math.max(1, Math.round(totalBeats(steps) * 4));
  const i = ((index16 % loop16) + loop16) % loop16;
  let acc = 0;
  let step = steps[0];
  let local16 = i;
  for (const candidate of steps) {
    const len = Math.max(1, Math.round(candidate.beats * 4));
    if (i < acc + len) {
      step = candidate;
      local16 = i - acc;
      break;
    }
    acc += len;
  }

  const resolved = resolveStep(step, project);
  const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
  const pos = i % 4;
  const beatIndex = Math.floor(i / 4);
  const hits: Hit[] = [];
  const { tracks } = project;

  if (!tracks.kick.mute && tracks.kick.pattern !== "off") {
    const inBar = i % 16;
    const pattern = tracks.kick.pattern;
    if (pattern === "drop") {
      const phraseLen = loop16 >= 32 ? 32 : 16;
      const phrase = i % phraseLen;
      const gapAt = phraseLen - 4;
      if (phrase === gapAt) hits.push(hit("kick", 34, 0, 0.95, 1, 0));
      else if (pos === 0 && phrase < gapAt) {
        const heavy = phrase === 0;
        hits.push(hit("kick", heavy ? 35 : 36, 0, heavy ? 0.9 : 0.45, 1, 0));
      }
    } else if (pattern === "stutter") {
      if (pos === 0) hits.push(hit("kick", 36, 0, 0.32, 1, 0));
      if (pos === 3) hits.push(hit("kick", 37, 0, 0.1, 0.62, 0));
    } else {
      const on =
        (pattern === "four" && pos === 0) ||
        (pattern === "half" && pos === 0 && beatIndex % 2 === 0) ||
        (pattern === "offbeat" && pos === 2) ||
        (pattern === "break" && (inBar === 0 || inBar === 6 || inBar === 8 || inBar === 14));
      if (on) hits.push(hit("kick", 36, 0, 0.5, 1, 0));
    }
  }

  if (!tracks.bass.mute && tracks.bass.pattern !== "off") {
    const bassMidi = midiFromPc(resolved.root, project.bassOctave);
    const pattern = tracks.bass.pattern;
    if (pattern === "reverse" && pos === 2) hits.push(hit("bass", bassMidi, 0, 0.42, 1, 12));
    if (pattern === "offbeat" && pos === 2) hits.push(hit("bass", bassMidi, 0, 0.4, 0.95, 0));
    if (pattern === "rolling") {
      hits.push(hit("bass", bassMidi, 0, 0.2, pos === 0 ? 1 : 0.62, 0));
    }
    if (pattern === "sustain" && local16 === 0) {
      hits.push(hit("bass", bassMidi, 0, Math.max(0.5, step.beats * 0.92), 0.9, 0));
    }
    if (pattern === "octave" && (pos === 0 || pos === 2)) {
      hits.push(hit("bass", bassMidi + (pos === 2 ? 12 : 0), 0, 0.42, 0.9, 0));
    }
    if (pattern === "rumble") {
      hits.push(hit("bass", bassMidi, 0, 0.16, pos === 0 ? 1 : 0.7, 0));
    }
    if (pattern === "acid" && (pos === 0 || pos === 2 || pos === 3)) {
      const glide = pos === 3 ? -12 : pos === 2 ? 7 : 0;
      hits.push(hit("bass", bassMidi, 0, 0.22, pos === 0 ? 1 : 0.78, glide));
    }
  }

  if (!tracks.chord.mute && tracks.chord.pattern !== "off" && notes.length) {
    const pattern = tracks.chord.pattern;
    if (pattern === "block" && local16 === 0) {
      notes.forEach((midi, n) => hits.push(hit("chord", midi, 0, step.beats * 0.92, 0.82 - n * 0.06, 0)));
    }
    if (pattern === "stab" && pos === 0) {
      notes.forEach((midi) => hits.push(hit("chord", midi, 0, 0.32, 0.9, 0)));
    }
    if (pattern === "offbeat" && pos === 2) {
      notes.forEach((midi) => hits.push(hit("chord", midi, 0, 0.4, 0.88, 0)));
    }
    if (pattern === "strum" && pos === 0) {
      notes.forEach((midi, n) => hits.push(hit("chord", midi, n * 0.045, 0.7, 0.86 - n * 0.05, 0)));
    }
    if (pattern === "arpup" || pattern === "arpdown" || pattern === "arpud") {
      const mode = pattern === "arpup" ? "up" : pattern === "arpdown" ? "down" : "ud";
      const midi = notes[arpIndex(local16, notes.length, mode)];
      hits.push(hit("chord", midi, 0, 0.22, pos === 0 ? 0.95 : 0.75, 0));
    }
    if (pattern === "gate") {
      notes.forEach((midi) => hits.push(hit("chord", midi, 0, 0.16, pos === 0 ? 0.95 : 0.58, 0)));
    }
  }

  if (!tracks.lead.mute && tracks.lead.pattern !== "off") {
    const pattern = tracks.lead.pattern;
    if (pattern === "seq") {
      const cell = project.lead[i % 16];
      if (cell) {
        const pc = degreeRoot(project.root, project.scale, cell.degree % 7);
        const midi = midiFromPc(pc, 5 + cell.octave);
        hits.push(hit("lead", midi, 0, 0.9, 0.9, 0));
      }
    }
    if ((pattern === "arp" || pattern === "stab") && notes.length && (pattern === "stab" ? pos === 2 : pos === 0 || pos === 2)) {
      if (pattern === "stab") {
        hits.push(hit("lead", notes[0] + 12, 0, 0.38, 0.92, tracks.lead.voice === "screech" ? 2 : 0));
      } else {
        const eighth = Math.floor(i / 2);
        const midi = notes[arpIndex(eighth, notes.length, "up")];
        hits.push(hit("lead", midi, 0, 0.42, 0.85, 0));
      }
    }
  }

  if (!tracks.hat.mute && tracks.hat.pattern !== "off") {
    const pattern = tracks.hat.pattern;
    if (pattern === "eighth" && (pos === 0 || pos === 2)) {
      hits.push(hit("hat", 42, 0, 0.2, pos === 0 ? 0.7 : 0.48, 0));
    }
    if (pattern === "sixteenth") {
      hits.push(hit("hat", 42, 0, 0.12, pos === 0 ? 0.75 : 0.38, 0));
    }
    if (pattern === "offbeat" && pos === 2) hits.push(hit("hat", 46, 0, 0.25, 0.7, 0));
    if (pattern === "roll") {
      const accent = pos === 0 ? 0.82 : pos === 2 ? 0.58 : 0.34;
      hits.push(hit("hat", pos === 2 ? 46 : 42, 0, 0.1, accent, 0));
    }
  }

  if (!tracks.clap.mute && tracks.clap.pattern !== "off") {
    const pattern = tracks.clap.pattern;
    if (pattern === "back" && pos === 0 && beatIndex % 2 === 1) {
      hits.push(hit("clap", 39, 0, 0.3, 0.95, 0));
    }
    if (pattern === "push" && ((pos === 0 && beatIndex % 2 === 1) || pos === 2)) {
      hits.push(hit("clap", 39, 0, 0.22, pos === 0 ? 0.95 : 0.42, 0));
    }
  }

  return hits;
}

function hit(
  track: Hit["track"],
  midi: number,
  offsetBeats: number,
  durBeats: number,
  velocity: number,
  glideSemis: number,
): Hit {
  return { track, midi, offsetBeats, durBeats, velocity, glideSemis };
}
