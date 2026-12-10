import { useRef } from "react";
import { Pause, Play, Repeat, Undo2, Zap } from "lucide-react";
import { isPlaying, playDrop, playRiser, togglePlayback } from "@/lib/audio/engine";
import { cn } from "@/lib/cn";
import { formatPosition } from "@/lib/music/theory";
import { useDaw } from "@/lib/store";
import { usePlayIndex, useProject } from "@/components/daw/hooks";

export function TransportBar() {
  const project = useProject();
  const playIndex = usePlayIndex();
  const setBpm = useDaw((s) => s.setBpm);
  const setLoop = useDaw((s) => s.setLoop);
  const undo = useDaw((s) => s.undo);
  const taps = useRef<number[]>([]);
  const playing = playIndex >= 0 || isPlaying();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-3">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2">
        <button
          type="button"
          aria-label={playing ? "Detener" : "Reproducir"}
          onClick={() => void togglePlayback()}
          className="inline-flex size-14 items-center justify-center rounded-full bg-primary text-ink"
        >
          {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
        </button>
        <button
          type="button"
          aria-pressed={project.loop}
          aria-label={project.loop ? "Desactivar bucle" : "Activar bucle"}
          onClick={() => setLoop(!project.loop)}
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-lg border",
            project.loop ? "border-transparent bg-honey text-ink" : "border-line bg-raised text-fg",
          )}
        >
          <Repeat className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Disparar drop"
          onClick={() => void playDrop()}
          className="inline-flex h-11 items-center rounded-lg border border-line bg-raised px-3 font-mono text-xs font-semibold tracking-wide text-honey"
        >
          Drop
        </button>
        <button
          type="button"
          aria-label="Disparar riser"
          onClick={() => void playRiser()}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-honey"
        >
          <Zap className="size-4" />
        </button>
        <div className="ml-auto flex items-center gap-2">
          <div className="text-right">
            <p className="font-mono text-lg leading-none font-semibold tabular-nums">{project.bpm}</p>
            <p className="font-mono text-xs text-muted tabular-nums">{formatPosition(playIndex)}</p>
          </div>
          <button
            type="button"
            aria-label="Bajar tempo"
            onClick={() => setBpm(project.bpm - 1)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised font-mono text-lg"
          >
            −
          </button>
          <button
            type="button"
            aria-label="Subir tempo"
            onClick={() => setBpm(project.bpm + 1)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised font-mono text-lg"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => {
              const now = performance.now();
              const recent = taps.current.filter((tap) => now - tap < 2200);
              recent.push(now);
              taps.current = recent;
              if (recent.length < 3) return;
              const gaps: number[] = [];
              for (let i = 1; i < recent.length; i += 1) gaps.push(recent[i] - recent[i - 1]);
              const avg = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
              setBpm(Math.round(60000 / avg));
            }}
            className="inline-flex min-h-11 items-center rounded-lg border border-line bg-raised px-3 font-mono text-xs font-semibold"
          >
            TAP
          </button>
        </div>
        <button
          type="button"
          onClick={undo}
          aria-label="Deshacer"
          className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-raised text-fg"
        >
          <Undo2 className="size-4" />
        </button>
      </div>
    </div>
  );
}
