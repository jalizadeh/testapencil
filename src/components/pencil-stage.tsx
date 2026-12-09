import { Box, Crosshair, Eraser, Layers2, Maximize2, Pencil, Play, RotateCw } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PencilIllustration } from "@/components/pencil-illustration";
import { pencilDemos, type PencilDemo } from "@/lib/pencil-demos";
import type { PencilRenderer } from "@/lib/pencil-renderer";
import { testStops } from "@/lib/pencil-tests";
import { hasPencilBox, pencilViews, type PencilFocus } from "@/lib/pencil-views";

const stopIcons = { barrel: Layers2, eraser: Eraser, point: Pencil, box: Box };
const keyTurns = new Map<string, ["x" | "y" | "z", number]>([
  ["ArrowUp", ["x", 0.13]],
  ["ArrowDown", ["x", -0.13]],
  ["ArrowLeft", ["y", -0.13]],
  ["ArrowRight", ["y", 0.13]],
  ["q", ["z", 0.13]],
  ["e", ["z", -0.13]],
]);

export function PencilStage({
  step,
  focus,
  demo,
  showWhole,
  onToggleWhole,
  onSelectTest,
}: {
  step: number;
  focus: PencilFocus;
  demo?: PencilDemo | undefined;
  showWhole: boolean;
  onToggleWhole: () => void;
  onSelectTest: (step: number) => void;
}) {
  const view = showWhole ? "whole" : focus;
  const helpId = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<PencilRenderer | null>(null);
  const latestView = useRef(view);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const [live, setLive] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [playback, setPlayback] = useState<"playing" | "finished" | null>(null);

  const demoInfo = demo ? pencilDemos[demo] : null;
  const showingDemo = live && playback !== null && demoInfo !== null;
  const focusText = `${pencilViews[view].label}: a yellow wooden pencil with a graphite point, silver band, and pink eraser${hasPencilBox(view) ? ", beside its labeled cardboard box" : ""}.`;

  useEffect(() => {
    latestView.current = view;
    renderer.current?.focus(view);
    setPlayback(null);
  }, [step, view]);

  useEffect(() => {
    const node = canvas.current;
    if (!node || !window.WebGL2RenderingContext || !window.ResizeObserver) return;
    let cancelled = false;

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || !event.cancelable || !event.deltaY) return;
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 380 : 1;
      const distance = Math.max(-220, Math.min(220, event.deltaY * units));
      if (renderer.current?.zoom(Math.exp(-distance * 0.0024))) event.preventDefault();
    }

    void import("@/lib/pencil-renderer")
      .then(({ mountPencil }) => {
        if (cancelled) return;
        renderer.current = mountPencil(node, latestView.current, () => setLive(false));
        node.addEventListener("wheel", wheel, { passive: false });
        setLive(true);
      })
      .catch(() => {
        // No WebGL (or a failed lazy load) still leaves an interactive illustration.
      });
    return () => {
      cancelled = true;
      node.removeEventListener("wheel", wheel);
      renderer.current?.dispose();
      renderer.current = null;
    };
  }, []);

  function resetView() {
    renderer.current?.focus(view);
    setPlayback(null);
  }

  function playDemo() {
    if (!demo || !renderer.current) return;
    setPlayback("playing");
    renderer.current.play(demo, () => setPlayback("finished"));
  }

  function startDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (!live || event.button !== 0 || pointers.current.size >= 2) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLCanvasElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const x = event.clientX;
    const y = event.clientY;
    pointers.current.set(event.pointerId, { x, y });
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(x - other.x, y - other.y);
      if (before > 8 && after > 8) {
        renderer.current?.zoom(after / before);
        const angle =
          Math.atan2(previous.y - other.y, previous.x - other.x) -
          Math.atan2(y - other.y, x - other.x);
        renderer.current?.rotate("z", Math.atan2(Math.sin(angle), Math.cos(angle)));
      }
    } else if (event.shiftKey) {
      renderer.current?.rotate("z", (previous.x - x) * 0.012);
    } else {
      renderer.current?.rotate("y", (x - previous.x) * 0.012);
      renderer.current?.rotate("x", (y - previous.y) * 0.012);
    }
  }

  function endDrag(event: PointerEvent<HTMLCanvasElement>) {
    pointers.current.delete(event.pointerId);
    if (!pointers.current.size) setDragging(false);
  }

  function keyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    if (!live || event.altKey || event.metaKey || event.ctrlKey) return;
    const turn = keyTurns.get(event.key) ?? keyTurns.get(event.key.toLowerCase());
    if (turn && !showingDemo) renderer.current?.rotate(...turn);
    else if (event.key === "+" || event.key === "=") renderer.current?.zoom(1.18);
    else if (event.key === "-" || event.key === "_") renderer.current?.zoom(1 / 1.18);
    else if (event.key === "Home" || (event.key === "Escape" && showingDemo)) resetView();
    else return;
    event.preventDefault();
  }

  return (
    <section
      className="specimen"
      aria-label="Pencil viewer"
      data-live={live}
      data-demo={showingDemo}
    >
      <div className="specimen-head">
        <div className="specimen-ident">
          <span className="specimen-index">01</span>
          <div>
            <strong>The specimen</strong>
            <span>HB graphite pencil</span>
          </div>
        </div>
        <div className="specimen-head-actions">
          {live && demoInfo && (
            <button
              type="button"
              className="specimen-demo"
              onClick={playDemo}
              aria-label={showingDemo ? `Replay: ${demoInfo.label}` : undefined}
            >
              {showingDemo ? (
                <RotateCw size={13} aria-hidden="true" />
              ) : (
                <Play size={13} aria-hidden="true" />
              )}
              {showingDemo ? "Replay" : demoInfo.button}
            </button>
          )}
          <span className="viewer-badge">
            <i />
            {live ? "3D VIEW" : "PENCIL VIEW"}
          </span>
        </div>
      </div>

      <div className="specimen-marks" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="specimen-plot" aria-hidden="true">
        <i />
        <i />
      </div>
      <div
        className="specimen-viewport"
        role={live ? undefined : "img"}
        aria-label={live ? undefined : focusText}
      >
        {!live && <PencilIllustration focus={view} />}
        <canvas
          ref={canvas}
          aria-hidden={live ? undefined : true}
          aria-label={showingDemo ? demoInfo.label : focusText}
          aria-describedby={live ? helpId : undefined}
          tabIndex={live ? 0 : -1}
          className="specimen-canvas"
          data-dragging={dragging}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onKeyDown={keyDown}
        />
      </div>
      <span className="sr-only" id={helpId}>
        {showingDemo
          ? "Use plus and minus to zoom, or Escape to return to the pencil."
          : "Drag or use the arrow keys to rotate. Shift-drag or press Q or E to turn clockwise or counterclockwise. Scroll, pinch, or press plus or minus to zoom. Home resets the view."}
      </span>

      <nav aria-label="Tests by pencil part" className="specimen-stops">
        {testStops.map(({ part, label, step: destination }) => {
          const Icon = stopIcons[part];
          return (
            <button
              key={part}
              type="button"
              className={`specimen-stop stop-${part}`}
              aria-current={step === destination ? "step" : undefined}
              onClick={() => {
                if (step === destination && !showWhole) resetView();
                onSelectTest(destination);
              }}
            >
              <Icon size={14} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>

      <footer className="specimen-foot">
        <span className="focus-label" aria-live="polite">
          <Crosshair size={17} aria-hidden="true" />
          <span>
            <small>
              {showingDemo
                ? playback === "finished"
                  ? "WHAT HAPPENED"
                  : "WATCH THE TEST"
                : "IN FOCUS"}
            </small>
            <strong>
              {showingDemo
                ? playback === "finished"
                  ? demoInfo.result
                  : demoInfo.label
                : pencilViews[view].label}
            </strong>
          </span>
        </span>
        <div className="specimen-tools">
          {live && (
            <button
              type="button"
              onClick={() => renderer.current?.rotate("z", -Math.PI / 6)}
              disabled={showingDemo}
              aria-label="Rotate pencil clockwise"
              title="Rotate clockwise (Z axis)"
              className="tool-button"
            >
              <RotateCw size={16} aria-hidden="true" />
            </button>
          )}
          {showingDemo ? (
            <button type="button" onClick={resetView} className="tool-button tool-fit">
              <Crosshair size={16} aria-hidden="true" />
              <span>Back to pencil</span>
            </button>
          ) : focus !== "whole" ? (
            <button type="button" onClick={onToggleWhole} className="tool-button tool-fit">
              {showWhole ? (
                <Crosshair size={16} aria-hidden="true" />
              ) : (
                <Maximize2 size={15} aria-hidden="true" />
              )}
              <span>{showWhole ? "Refocus" : "See whole pencil"}</span>
            </button>
          ) : (
            live && (
              <span
                className="drag-hint"
                title="Shift-drag to roll. On touch screens, pinch to zoom and twist to roll."
              >
                Drag to rotate · Scroll to zoom
              </span>
            )
          )}
        </div>
      </footer>
    </section>
  );
}
