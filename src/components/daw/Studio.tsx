import { useMemo, useState, type ReactNode } from "react";
import {
  Cat,
  ChevronLeft,
  ChevronRight,
  Copy,
  Dices,
  Download,
  Plus,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { previewChord } from "@/lib/audio/engine";
import { cn } from "@/lib/cn";
import { midiBlob } from "@/lib/music/midi";
import { renderWav } from "@/lib/audio/engine";
import { activeSteps, resolveStep, stepAtSixteenth, totalBeats } from "@/lib/music/project";
import { PRESETS } from "@/lib/music/presets";
import {
  chordNotes,
  chordSymbol,
  diatonicQuality,
  formatPosition,
  keyName,
  midiFromPc,
  noteLabel,
  prefersFlats,
  romanNumeral,
  SCALE_ORDER,
  SCALES,
  spell,
  QUALITY_LABEL,
  QUALITY_ORDER,
} from "@/lib/music/theory";
import type { Project } from "@/lib/music/types";
import { TRACK_IDS } from "@/lib/music/types";
import { downloadBlob, safeName } from "@/lib/music/wav";
import { PATTERN_OPTIONS, TRACK_META, VOICE_OPTIONS, useDaw } from "@/lib/store";
import { usePlayIndex, useProject } from "@/components/daw/hooks";
import { Choice, Panel, Slider } from "@/components/daw/ui";
import { Visualizer } from "@/components/daw/Visualizer";

const BEATS = [1, 2, 3, 4, 8];
const WIDTH: Record<number, string> = {
  1: "w-16",
  2: "w-28",
  3: "w-36",
  4: "w-44",
  8: "w-64",
};

export function Studio() {
  const project = useProject();
  const panel = useDaw((s) => s.panel);
  const setPanel = useDaw((s) => s.setPanel);
  const playIndex = usePlayIndex();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 pt-4 pb-36">
      <Header project={project} />
      <Visualizer />
      <NowPlaying project={project} playIndex={playIndex} />
      <ChordStrip project={project} playIndex={playIndex} />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(
          [
            ["edit", "Acorde"],
            ["patterns", "Patrones"],
            ["lead", "Lead"],
            ["mix", "Mezcla"],
            ["export", "Exportar"],
          ] as const
        ).map(([id, label]) => (
          <Choice key={id} active={panel === id} onClick={() => setPanel(id)} className="shrink-0">
            {label}
          </Choice>
        ))}
      </div>
      {panel === "edit" && <Editor project={project} />}
      {panel === "patterns" && <Patterns project={project} />}
      {panel === "lead" && <LeadPanel project={project} playIndex={playIndex} />}
      {panel === "mix" && <Mixer project={project} />}
      {panel === "export" && <ExportPanel project={project} />}
    </div>
  );
}

function Header({ project }: { project: Project }) {
  const projects = useDaw((s) => s.projects);
  const rename = useDaw((s) => s.rename);
  const switchProject = useDaw((s) => s.switchProject);
  const newProject = useDaw((s) => s.newProject);
  const duplicateProject = useDaw((s) => s.duplicateProject);
  const deleteProject = useDaw((s) => s.deleteProject);

  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-ink">
          <Cat className="size-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xl leading-none font-extrabold tracking-tight">
            MEOW <span className="font-mono text-sm font-medium text-honey">DAW</span>
          </p>
          <p className="text-sm text-muted">Kicks, drops y hard techno</p>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="block">
          <span className="sr-only">Nombre del proyecto</span>
          <input
            value={project.name}
            onChange={(event) => rename(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-line bg-surface px-3 text-base font-semibold"
            maxLength={48}
          />
        </label>
        <label className="block">
          <span className="sr-only">Proyectos</span>
          <select
            value={project.id}
            onChange={(event) => switchProject(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-line bg-raised px-3 font-mono text-sm sm:max-w-56"
          >
            {projects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <Choice onClick={newProject}>Nuevo</Choice>
        <Choice onClick={duplicateProject}>Duplicar</Choice>
        <Choice onClick={deleteProject} className={projects.length < 2 ? "opacity-40" : undefined}>
          Borrar
        </Choice>
      </div>
    </header>
  );
}

function NowPlaying({ project, playIndex }: { project: Project; playIndex: number }) {
  const flats = prefersFlats(project.root, project.scale);
  const located = playIndex >= 0 ? stepAtSixteenth(project, playIndex) : null;
  const selectedId = useDaw((s) => s.selectedStepId);
  const selected = project.steps.find((s) => s.id === selectedId) ?? project.steps[0];
  const step = located?.step ?? selected;
  const resolved = resolveStep(step, project);
  const symbol = chordSymbol(resolved.root, resolved.quality, flats);
  const roman = resolved.degree === null ? "crom" : romanNumeral(resolved.degree, resolved.quality);
  const sentence = activeSteps(project)
    .map((item) => {
      const chord = resolveStep(item, project);
      return chord.degree === null ? chordSymbol(chord.root, chord.quality, flats) : romanNumeral(chord.degree, chord.quality);
    })
    .join("  ·  ");
  const beats = totalBeats(activeSteps(project));
  const bars = beats / 4;

  return (
    <section className="flex items-end justify-between gap-3">
      <div className="min-w-0">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          {playIndex >= 0 && <span className="live-dot size-2 rounded-full bg-primary" aria-hidden="true" />}
          {playIndex >= 0 ? "Sonando" : "Listo"}
          <span className="tabular-nums text-honey">{formatPosition(Math.max(0, playIndex))}</span>
        </p>
        <h1 className="mt-1 text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">{symbol}</h1>
        <p className="mt-2 truncate font-mono text-sm text-honey">{roman}</p>
        <p className="mt-1 truncate text-sm text-muted">{sentence}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-mono text-sm text-fg">
          {keyName(project.root, project.scale)} {SCALES[project.scale].name}
        </p>
        <p className="font-mono text-xs text-muted tabular-nums">
          {beats} tiempos
          {Number.isInteger(bars) ? ` · ${bars} compases` : ""}
        </p>
      </div>
    </section>
  );
}

function ChordStrip({ project, playIndex }: { project: Project; playIndex: number }) {
  const selectedId = useDaw((s) => s.selectedStepId);
  const selectStep = useDaw((s) => s.selectStep);
  const addStep = useDaw((s) => s.addStep);
  const flats = prefersFlats(project.root, project.scale);
  const playingId = playIndex >= 0 ? stepAtSixteenth(project, playIndex).step.id : null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {project.steps.map((step, index) => {
        const resolved = resolveStep(step, project);
        const playing = step.id === playingId;
        const selected = step.id === selectedId;
        return (
          <button
            key={step.id}
            type="button"
            onClick={() => selectStep(step.id)}
            className={cn(
              "flex h-28 shrink-0 flex-col items-start justify-between rounded-xl border p-3 text-left",
              WIDTH[step.beats] ?? "w-40",
              playing
                ? "border-transparent bg-primary text-ink"
                : selected
                  ? "border-honey bg-raised text-fg"
                  : "border-line bg-surface text-fg",
            )}
          >
            <span className={cn("font-mono text-xs", playing ? "text-ink" : "text-muted")}>
              {String(index + 1).padStart(2, "0")} · {step.beats}t
            </span>
            <span className="text-2xl leading-none font-extrabold">
              {chordSymbol(resolved.root, resolved.quality, flats)}
            </span>
            <span className={cn("font-mono text-xs", playing ? "text-ink" : "text-honey")}>
              {resolved.degree === null ? "crom" : romanNumeral(resolved.degree, resolved.quality)}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={addStep}
        className="flex h-28 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-line bg-surface text-primary"
        aria-label="Añadir acorde"
      >
        <Plus className="size-6" />
      </button>
    </div>
  );
}

function Editor({ project }: { project: Project }) {
  const selectedId = useDaw((s) => s.selectedStepId);
  const step = project.steps.find((s) => s.id === selectedId) ?? project.steps[0];
  const flats = prefersFlats(project.root, project.scale);
  const resolved = resolveStep(step, project);
  const notes = chordNotes(resolved.root, resolved.quality, step.octave, step.inversion);
  const setDegree = useDaw((s) => s.setDegree);
  const setQuality = useDaw((s) => s.setQuality);
  const setBeats = useDaw((s) => s.setBeats);
  const setInversion = useDaw((s) => s.setInversion);
  const setOctave = useDaw((s) => s.setOctave);
  const setChromatic = useDaw((s) => s.setChromatic);
  const setKey = useDaw((s) => s.setKey);
  const setScale = useDaw((s) => s.setScale);
  const moveStep = useDaw((s) => s.moveStep);
  const duplicateStep = useDaw((s) => s.duplicateStep);
  const deleteStep = useDaw((s) => s.deleteStep);
  const soloStep = useDaw((s) => s.soloStep);
  const surprise = useDaw((s) => s.surprise);
  const applyPresetId = useDaw((s) => s.applyPresetId);
  const solo = project.soloStepId === step.id;

  return (
    <div className="flex flex-col gap-3">
      <Panel
        title="Tonalidad"
        action={
          <button type="button" onClick={surprise} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold">
            <Dices className="size-4" aria-hidden="true" />
            Sorpréndeme
          </button>
        }
      >
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 12 }, (_, pc) => (
            <Choice key={pc} active={project.root === pc} onClick={() => setKey(pc)} className="px-0">
              {keyName(pc, project.scale)}
            </Choice>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {SCALE_ORDER.map((id) => (
            <Choice key={id} active={project.scale === id} onClick={() => setScale(id)}>
              {SCALES[id].name}
            </Choice>
          ))}
        </div>
      </Panel>

      <Panel
        title={`Editar ${chordSymbol(resolved.root, resolved.quality, flats)}`}
        action={
          <button
            type="button"
            onClick={() => void previewChord(notes)}
            className="min-h-11 rounded-lg bg-primary px-3 text-sm font-semibold text-ink"
          >
            Oír acorde
          </button>
        }
      >
        <p className="mb-2 text-xs text-muted">Grado en la escala. Si lo cambias, la calidad vuelve a ser diatónica.</p>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }, (_, degree) => {
            const quality =
              step.degree === degree ? resolved.quality : diatonicQuality(project.root, project.scale, degree);
            return (
              <Choice key={degree} active={step.degree === degree} onClick={() => setDegree(step.id, degree)} className="px-0 text-xs">
                {romanNumeral(degree, quality)}
              </Choice>
            );
          })}
        </div>
        <p className="mt-3 mb-2 text-xs text-muted">Calidad</p>
        <div className="flex flex-wrap gap-1">
          {QUALITY_ORDER.map((quality) => (
            <Choice key={quality} active={resolved.quality === quality} onClick={() => setQuality(step.id, quality)}>
              {QUALITY_LABEL[quality]}
            </Choice>
          ))}
        </div>
        <p className="mt-3 mb-2 text-xs text-muted">Fundamental cromática</p>
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 12 }, (_, pc) => (
            <Choice key={pc} active={resolved.root === pc} onClick={() => setChromatic(step.id, pc)} className="px-0 font-mono text-xs">
              {spell(pc, flats)}
            </Choice>
          ))}
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Field label="Tiempos">
            {BEATS.map((beats) => (
              <Choice key={beats} active={step.beats === beats} onClick={() => setBeats(step.id, beats)}>
                {beats}
              </Choice>
            ))}
          </Field>
          <Field label="Inversión">
            {[0, 1, 2].map((inversion) => (
              <Choice
                key={inversion}
                active={step.inversion === inversion}
                onClick={() => setInversion(step.id, inversion)}
              >
                {inversion}
              </Choice>
            ))}
          </Field>
          <Field label="Octava">
            {[3, 4, 5].map((octave) => (
              <Choice key={octave} active={step.octave === octave} onClick={() => setOctave(step.id, octave)}>
                {octave}
              </Choice>
            ))}
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <IconButton label="Mover a la izquierda" onClick={() => moveStep(step.id, -1)}>
            <ChevronLeft className="size-4" />
          </IconButton>
          <IconButton label="Mover a la derecha" onClick={() => moveStep(step.id, 1)}>
            <ChevronRight className="size-4" />
          </IconButton>
          <IconButton label="Duplicar acorde" onClick={() => duplicateStep(step.id)}>
            <Copy className="size-4" />
          </IconButton>
          <IconButton label="Borrar acorde" onClick={() => deleteStep(step.id)}>
            <Trash2 className="size-4" />
          </IconButton>
          <Choice active={solo} onClick={() => soloStep(step.id)}>
            {solo ? "Quitar solo" : "Solo este acorde"}
          </Choice>
        </div>
        <p className="mt-3 font-mono text-sm text-honey">
          {notes.map((midi) => noteLabel(midi, flats)).join("   ")}
        </p>
        <Keyboard notes={notes} flats={flats} rootPc={resolved.root} />
      </Panel>

      <Panel title="Presets">
        <PresetGroup title="Canción" group="cancion" onPick={applyPresetId} />
        <PresetGroup title="Hardstyle" group="hardstyle" onPick={applyPresetId} />
        <PresetGroup title="Hard techno" group="techno" onPick={applyPresetId} />
      </Panel>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs text-muted">{label}</p>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-fg"
    >
      {children}
    </button>
  );
}

function PresetGroup({
  title,
  group,
  onPick,
}: {
  title: string;
  group: "cancion" | "hardstyle" | "techno";
  onPick: (id: string) => void;
}) {
  const items = PRESETS.filter((preset) => preset.group === group);
  return (
    <div className="mb-3 last:mb-0">
      <p className="mb-2 text-xs text-muted">{title}</p>
      <div className="grid gap-2">
        {items.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => onPick(preset.id)}
            className="min-h-11 rounded-lg border border-line bg-raised px-3 py-2 text-left"
          >
            <span className="block text-sm font-semibold">{preset.name}</span>
            <span className="block text-xs text-muted">{preset.blurb}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Keyboard({ notes, flats, rootPc }: { notes: number[]; flats: boolean; rootPc: number }) {
  const start = useMemo(() => {
    const low = notes.length ? Math.min(...notes) : 60;
    const octave = Math.max(3, Math.min(5, Math.floor(low / 12) - 1));
    return midiFromPc(0, octave);
  }, [notes]);
  const chord = new Set(notes);
  return (
    <div className="mt-3 grid grid-cols-6 gap-1">
      {Array.from({ length: 24 }, (_, i) => {
        const midi = start + i;
        const black = [1, 3, 6, 8, 10].includes(midi % 12);
        const on = chord.has(midi);
        const isRoot = on && midi % 12 === rootPc;
        return (
          <button
            key={midi}
            type="button"
            onClick={() => void previewChord([midi])}
            className={cn(
              "min-h-11 rounded-lg border font-mono text-xs",
              isRoot
                ? "border-transparent bg-honey text-ink"
                : on
                  ? "border-transparent bg-primary text-ink"
                  : black
                    ? "border-line bg-ink text-muted"
                    : "border-line bg-fg text-ink",
            )}
          >
            {noteLabel(midi, flats)}
          </button>
        );
      })}
    </div>
  );
}

function Patterns({ project }: { project: Project }) {
  const setTrack = useDaw((s) => s.setTrack);
  const setBassOctave = useDaw((s) => s.setBassOctave);
  return (
    <div className="flex flex-col gap-3">
      {TRACK_IDS.map((id) => (
        <Panel key={id} title={TRACK_META[id].label}>
          <p className="mb-2 text-sm text-muted">{TRACK_META[id].hint}</p>
          <div className="flex flex-wrap gap-1">
            {PATTERN_OPTIONS[id].map((option) => (
              <Choice
                key={option.id}
                active={project.tracks[id].pattern === option.id}
                onClick={() => setTrack(id, { pattern: option.id })}
              >
                {option.label}
              </Choice>
            ))}
          </div>
          {VOICE_OPTIONS[id].length > 0 && (
            <div className="mt-3">
              <p className="mb-2 text-xs text-muted">Sintetizador</p>
              <div className="flex flex-wrap gap-1">
                {VOICE_OPTIONS[id].map((option) => (
                  <Choice
                    key={option.id}
                    active={project.tracks[id].voice === option.id}
                    onClick={() => setTrack(id, { voice: option.id })}
                  >
                    {option.label}
                  </Choice>
                ))}
              </div>
            </div>
          )}
          {id === "bass" && (
            <div className="mt-3">
              <p className="mb-2 text-xs text-muted">Octava del bajo</p>
              <div className="flex gap-1">
                {[1, 2, 3].map((octave) => (
                  <Choice key={octave} active={project.bassOctave === octave} onClick={() => setBassOctave(octave)}>
                    {octave}
                  </Choice>
                ))}
              </div>
            </div>
          )}
        </Panel>
      ))}
    </div>
  );
}

function LeadPanel({ project, playIndex }: { project: Project; playIndex: number }) {
  const [brush, setBrush] = useState(0);
  const [octave, setOctave] = useState(0);
  const paintLead = useDaw((s) => s.paintLead);
  const clearLead = useDaw((s) => s.clearLead);
  const loadHook = useDaw((s) => s.loadHook);
  const setTrack = useDaw((s) => s.setTrack);
  const flats = prefersFlats(project.root, project.scale);
  const current = playIndex >= 0 ? playIndex % 16 : -1;
  const voice = project.tracks.lead.voice;

  return (
    <Panel
      title="Secuencia del lead"
      action={
        <div className="flex gap-1">
          <Choice onClick={loadHook}>Hook</Choice>
          <Choice onClick={clearLead}>Limpiar</Choice>
        </div>
      }
    >
      <p className="mb-2 text-sm text-muted">
        Elige un grado y pinta los 16 pasos de un compás. Se repite sobre toda la progresión y sigue la tonalidad.
      </p>
      <div className="mb-3 flex flex-wrap gap-1">
        {VOICE_OPTIONS.lead.map((option) => (
          <Choice
            key={option.id}
            active={voice === option.id}
            onClick={() => setTrack("lead", { voice: option.id })}
          >
            {option.label}
          </Choice>
        ))}
      </div>
      <p className="mb-2 text-xs text-muted">Pincel</p>
      <div className="mb-2 grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }, (_, degree) => (
          <Choice key={degree} active={brush === degree} onClick={() => setBrush(degree)} className="px-0 font-mono text-xs">
            {spell((project.root + SCALES[project.scale].intervals[degree]) % 12, flats)}
          </Choice>
        ))}
      </div>
      <div className="mb-3 flex gap-1">
        {([-1, 0, 1] as const).map((value) => (
          <Choice key={value} active={octave === value} onClick={() => setOctave(value)}>
            {value === 0 ? "8va" : value > 0 ? "+8va" : "−8va"}
          </Choice>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {project.lead.map((cell, index) => {
          const same = cell?.degree === brush && cell.octave === octave;
          const label = cell
            ? spell((project.root + SCALES[project.scale].intervals[cell.degree % 7]) % 12, flats) +
              (cell.octave > 0 ? "+" : cell.octave < 0 ? "−" : "")
            : "·";
          return (
            <button
              key={index}
              type="button"
              onClick={() => paintLead(index, same ? null : { degree: brush, octave })}
              className={cn(
                "min-h-14 rounded-lg border font-mono text-sm font-semibold",
                cell ? "border-transparent bg-primary text-ink" : "border-line bg-raised text-muted",
                current === index && "border-honey",
              )}
            >
              <span className="block text-xs opacity-70">{index + 1}</span>
              {label}
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

function Mixer({ project }: { project: Project }) {
  const [focus, setFocus] = useState<(typeof TRACK_IDS)[number]>("bass");
  const setTrack = useDaw((s) => s.setTrack);
  const setMaster = useDaw((s) => s.setMaster);
  const setRoom = useDaw((s) => s.setRoom);
  const setGrit = useDaw((s) => s.setGrit);
  const track = project.tracks[focus];
  const meta = TRACK_META[focus];

  return (
    <Panel title="Mezcla">
      <Slider
        label="Master"
        min={0}
        max={1}
        step={0.01}
        value={project.master}
        display={`${Math.round(project.master * 100)}%`}
        onChange={setMaster}
      />
      <Slider
        label="Sala"
        min={0}
        max={1}
        step={0.01}
        value={project.room}
        display={`${Math.round(project.room * 100)}`}
        onChange={setRoom}
      />
      <Slider
        label="Agresividad"
        min={0}
        max={1}
        step={0.01}
        value={project.grit}
        display={`${Math.round(project.grit * 100)}`}
        onChange={setGrit}
      />
      <p className="mb-1 text-sm text-muted">
        La sala alarga kicks y drops. La agresividad aprieta el sidechain y la distorsión de la mezcla.
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {TRACK_IDS.map((id) => {
          const item = project.tracks[id];
          const active = id === focus;
          return (
            <div
              key={id}
              className={cn(
                "flex items-center justify-between rounded-lg border pr-1 pl-3",
                active ? "border-honey bg-raised" : "border-line bg-ink",
              )}
            >
              <button type="button" onClick={() => setFocus(id)} className="min-h-14 flex-1 py-2 text-left">
                <span className="block text-sm font-semibold">{TRACK_META[id].label}</span>
                <span className="font-mono text-xs text-muted tabular-nums">{Math.round(item.volume * 100)}</span>
              </button>
              <button
                type="button"
                aria-label={item.mute ? `Activar ${TRACK_META[id].label}` : `Silenciar ${TRACK_META[id].label}`}
                aria-pressed={item.mute}
                onClick={() => setTrack(id, { mute: !item.mute })}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-lg border",
                  item.mute ? "border-transparent bg-danger text-ink" : "border-line bg-surface text-fg",
                )}
              >
                {item.mute ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          );
        })}
      </div>
      <div className="mt-3">
        <p className="mb-1 text-sm font-semibold">{meta.label}</p>
        <p className="mb-2 text-sm text-muted">{meta.hint}</p>
        <Slider
          label="Volumen"
          min={0}
          max={1}
          step={0.01}
          value={track.volume}
          display={`${Math.round(track.volume * 100)}%`}
          onChange={(volume) => setTrack(focus, { volume })}
        />
        {meta.knobs.map((knob) => (
          <Slider
            key={knob.key}
            label={knob.label}
            min={0}
            max={1}
            step={0.01}
            value={track[knob.key]}
            display={`${Math.round(track[knob.key] * 100)}`}
            onChange={(value) => setTrack(focus, { [knob.key]: value })}
          />
        ))}
      </div>
    </Panel>
  );
}

function ExportPanel({ project }: { project: Project }) {
  const [loops, setLoops] = useState(4);
  const [status, setStatus] = useState("WAV es el sonido del estudio. MIDI es la progresión para otro DAW.");
  const [busy, setBusy] = useState(false);
  const flats = prefersFlats(project.root, project.scale);
  const steps = activeSteps(project);
  const romans = steps
    .map((step) => {
      const chord = resolveStep(step, project);
      return chord.degree === null ? chordSymbol(chord.root, chord.quality, flats) : romanNumeral(chord.degree, chord.quality);
    })
    .join(" – ");
  const symbols = steps
    .map((step) => {
      const chord = resolveStep(step, project);
      return chordSymbol(chord.root, chord.quality, flats);
    })
    .join(" | ");
  const beats = totalBeats(steps);
  const bars = beats / 4;
  const chart = `${keyName(project.root, project.scale)} ${SCALES[project.scale].name} · ${project.bpm} BPM\n${romans}\n${symbols}`;

  return (
    <Panel title="Exportar">
      <p className="mb-3 text-sm text-muted">
        {Number.isInteger(bars) ? bars : bars.toFixed(2)} compases por vuelta, {beats} tiempos. El WAV incluye el kick, la
        sala, los drops y los sintes que estás oyendo.
      </p>
      <div className="mb-3 flex flex-wrap gap-1">
        {[1, 2, 4, 8].map((count) => (
          <Choice key={count} active={loops === count} onClick={() => setLoops(count)}>
            {count} {count === 1 ? "vuelta" : "vueltas"}
          </Choice>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            const bytes = midiBlob(project);
            if (bytes.size < 40) {
              setStatus("El MIDI salió vacío.");
              return;
            }
            downloadBlob(bytes, `${safeName(project.name)}.mid`);
            setStatus("MIDI descargado.");
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold disabled:opacity-40"
        >
          <Download className="size-4" />
          MIDI
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            setStatus("Renderizando WAV…");
            void renderWav(project, loops)
              .then((blob) => {
                downloadBlob(blob, `${safeName(project.name)}.wav`);
                setStatus("WAV descargado.");
              })
              .catch((error: unknown) => {
                setStatus(error instanceof Error ? error.message : "No se pudo renderizar.");
              })
              .finally(() => setBusy(false));
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-ink disabled:opacity-40"
        >
          <Download className="size-4" />
          {busy ? "Render…" : "WAV"}
        </button>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(chart).then(
              () => setStatus("Carta copiada."),
              () => setStatus("Selecciona la carta y cópiala a mano."),
            );
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-raised px-3 text-sm font-semibold"
        >
          <Copy className="size-4" />
          Copiar carta
        </button>
      </div>
      <pre className="mt-3 overflow-x-auto rounded-lg border border-line bg-ink p-3 font-mono text-sm leading-relaxed text-fg">
        {chart}
      </pre>
      <p className="mt-2 text-sm text-muted">{status}</p>
    </Panel>
  );
}
