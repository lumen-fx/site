import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Ansi } from "../lib/ansi";
import { Runtime, type RunResult } from "../lib/runtime";
import { RUN_TIMEOUT_MS, SAMPLES, VERSION, type Sample } from "../data";
import { WASM_BYTES } from "../generated/runtime";
import { Editor } from "./Editor";

// The playground. It opens on a documented program with the output it printed
// when this page was built, so there is a result on screen before anything
// downloads. The runtime, candela compiled to WebAssembly, loads the first
// time someone reaches for the editor or the Run button, and from then on Run
// compiles and runs whatever is in the editor, in a worker in this tab.

type Load = "idle" | "loading" | "ready" | "unavailable";

interface Result {
  text: string;
  failed: boolean;
  // "built": printed at build time. "live": run in this tab.
  origin: "built" | "live";
  note?: string;
}

export interface PlaygroundHandle {
  open: (sample: Sample) => void;
}

function megabytes(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

const builtNote = VERSION
  ? `Printed by candela ${VERSION} when this page was built.`
  : "Printed by candela when this page was built.";

export const Playground = forwardRef<PlaygroundHandle>(function Playground(_, ref) {
  const [samples, setSamples] = useState<Sample[]>(SAMPLES);
  const [active, setActive] = useState(0);
  const [sources, setSources] = useState<Record<string, string>>(() =>
    Object.fromEntries(SAMPLES.map((s) => [s.id, s.code])),
  );
  const [results, setResults] = useState<Record<string, Result>>(() =>
    Object.fromEntries(
      SAMPLES.map((s) => [s.id, { text: s.output, failed: false, origin: "built" as const }]),
    ),
  );
  const [load, setLoad] = useState<Load>(WASM_BYTES > 0 ? "idle" : "unavailable");
  const [busy, setBusy] = useState(false);

  const runtime = useRef<Runtime | null>(null);
  const warming = useRef<Promise<boolean> | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const sample = samples[active];
  const source = sources[sample.id] ?? sample.code;
  const result = results[sample.id];
  const edited = source !== sample.code;

  useEffect(() => () => runtime.current?.dispose(), []);

  // Start the download once, the first time it looks wanted.
  const warm = useCallback((): Promise<boolean> => {
    if (WASM_BYTES === 0) return Promise.resolve(false);
    if (!warming.current) {
      runtime.current = new Runtime();
      setLoad("loading");
      warming.current = runtime.current.warm(30000).then((r: RunResult) => {
        const ok = !r.unavailable && !r.timedOut;
        setLoad(ok ? "ready" : "unavailable");
        if (!ok) warming.current = null;
        return ok;
      });
    }
    return warming.current;
  }, []);

  const run = useCallback(async () => {
    if (busy) return;
    const id = sample.id;
    const code = sources[id] ?? sample.code;
    setBusy(true);
    const ok = await warm();
    if (!ok || !runtime.current) {
      setBusy(false);
      setResults((all) => ({
        ...all,
        [id]: {
          ...all[id],
          note: "The runtime did not load in this browser. The output shown is from the build.",
        },
      }));
      return;
    }
    const started = performance.now();
    const r = await runtime.current.run(code, RUN_TIMEOUT_MS);
    const took = Math.max(1, Math.round(performance.now() - started));
    setBusy(false);

    let next: Result;
    if (r.stopped) next = { text: "", failed: true, origin: "live", note: "Stopped." };
    else if (r.timedOut)
      next = {
        text: "",
        failed: true,
        origin: "live",
        note: `Stopped after ${RUN_TIMEOUT_MS / 1000} seconds, the longest this page lets a program run.`,
      };
    else
      next = {
        text: r.output.replace(/\n$/, ""),
        failed: r.failed,
        origin: "live",
        note: r.failed
          ? `The compiler rejected it in this tab, in ${took} ms. Nothing ran.`
          : `Compiled and ran in this tab in ${took} ms.`,
      };
    setResults((all) => ({ ...all, [id]: next }));
  }, [busy, sample, sources, warm]);

  const stop = () => runtime.current?.interrupt();

  const reset = () => {
    setSources((all) => ({ ...all, [sample.id]: sample.code }));
    setResults((all) => ({
      ...all,
      [sample.id]: { text: sample.output, failed: Boolean(sample.fails), origin: "built" },
    }));
  };

  useImperativeHandle(
    ref,
    () => ({
      open(extra: Sample) {
        setSamples((all) => {
          const at = all.findIndex((s) => s.id === extra.id);
          if (at >= 0) {
            setActive(at);
            return all;
          }
          setActive(all.length);
          return [...all, extra];
        });
        setSources((all) => ({ ...all, [extra.id]: all[extra.id] ?? extra.code }));
        setResults((all) => ({
          ...all,
          [extra.id]: all[extra.id] ?? { text: extra.output, failed: Boolean(extra.fails), origin: "built" },
        }));
        void warm();
      },
    }),
    [warm],
  );

  // Arrow keys move between tabs, as the tabs pattern expects.
  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (delta === 0) return;
    event.preventDefault();
    const next = (index + delta + samples.length) % samples.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const status =
    load === "unavailable"
      ? "runtime unavailable"
      : load === "loading"
        ? "loading runtime"
        : load === "ready"
          ? busy
            ? "running"
            : "runtime ready"
          : `runtime loads on first run, ${megabytes(WASM_BYTES)}`;

  return (
    <div className="pg" id="playground">
      <div className="pg__tabs" role="tablist" aria-label="Example programs">
        {samples.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={i === active}
            aria-controls="pg-panel"
            tabIndex={i === active ? 0 : -1}
            className="pg__tab"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="pg__panel" id="pg-panel" role="tabpanel" aria-labelledby={`tab-${sample.id}`}>
        <div className="pg__file">
          <span className="pg__name">
            {sample.file}
            {edited ? <span className="pg__edited">edited</span> : null}
          </span>
          <span className="pg__state" aria-live="polite">
            {status}
          </span>
        </div>

        <Editor
          id={`src-${sample.id}`}
          value={source}
          label={`${sample.file}, editable candela source`}
          onChange={(next) => setSources((all) => ({ ...all, [sample.id]: next }))}
          onRun={() => void run()}
          onIntent={() => void warm()}
        />

        <div className="pg__actions">
          {busy && load === "ready" ? (
            <button type="button" className="btn btn--accent" onClick={stop}>
              Stop
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--accent"
              onClick={() => void run()}
              onPointerEnter={() => void warm()}
              disabled={load === "unavailable" || busy}
            >
              Run
            </button>
          )}
          <span className="pg__hint">
            <kbd>Ctrl</kbd> + <kbd>Enter</kbd> in the editor
          </span>
          {edited ? (
            <button type="button" className="btn btn--quiet btn--small" onClick={reset}>
              Reset
            </button>
          ) : null}
          <a className="pg__docs" href={sample.docs}>
            Read about it
          </a>
        </div>

        <div className={`pg__out${result.failed ? " pg__out--failed" : ""}`} aria-live="polite">
          <p className="pg__out-label">{result.origin === "built" ? builtNote : result.note}</p>
          {result.origin === "built" && result.note ? (
            <p className="pg__out-label">{result.note}</p>
          ) : null}
          {result.text !== "" ? (
            <pre className="pg__out-text" tabIndex={0}>
              <Ansi text={result.text} />
            </pre>
          ) : null}
        </div>
      </div>
    </div>
  );
});
