import { useState } from "react";
import { BENCH_COLUMNS, BENCH_ROWS, BENCH_SETUP, BENCH_URL } from "../data";

// The benchmark table from BENCHMARKS.md, read as three head-to-head
// comparisons. Each headline figure is the geometric mean of the per-program
// ratios, computed here from the table the build fetched, and picking one
// shows its programs as candela against that one rival, sorted by margin. The
// comparison candela loses some of, candela-vm against LuaJIT with its JIT on,
// is one of the three, so a loss shows up as plainly as a win.

const col = (name: string) =>
  BENCH_COLUMNS.findIndex((c) => c.toLowerCase() === name.toLowerCase());

interface Matchup {
  id: string;
  ours: number;
  theirs: number;
  oursLabel: string;
  theirsLabel: string;
  // Under the headline figure: which candela, against what.
  how: string;
}

const MATCHUPS: Matchup[] = [
  {
    id: "python",
    ours: col("Candela"),
    theirs: col("Python 3"),
    oursLabel: "candela",
    theirsLabel: "Python 3",
    how: "candela file.cdl, run from source",
  },
  {
    id: "luajit-off",
    ours: col("Candela"),
    theirs: col("LuaJIT (-joff)"),
    oursLabel: "candela",
    theirsLabel: "LuaJIT, JIT off",
    how: "candela file.cdl, run from source",
  },
  {
    id: "luajit",
    ours: col("candela-vm"),
    theirs: col("LuaJIT"),
    oursLabel: "candela-vm",
    theirsLabel: "LuaJIT, JIT on",
    how: "compiled with candela build, run on candela-vm",
  },
].filter((m) => m.ours >= 0 && m.theirs >= 0);

interface Row {
  name: string;
  ours: number;
  theirs: number;
  // How many times faster candela is; below 1 means it is slower.
  ratio: number;
}

function rows(m: Matchup): Row[] {
  return BENCH_ROWS.map((r) => ({
    name: r.name,
    ours: r.times[m.ours],
    theirs: r.times[m.theirs],
    ratio: r.times[m.theirs] / r.times[m.ours],
  })).sort((a, b) => b.ratio - a.ratio);
}

function geomean(values: number[]): number {
  return Math.exp(values.reduce((sum, v) => sum + Math.log(v), 0) / values.length);
}

function times(ratio: number): string {
  return ratio >= 10 ? `${Math.round(ratio)}x` : `${ratio.toFixed(1)}x`;
}

// "17x faster" or "3.6x slower", always as a multiple of at least one.
function margin(ratio: number): string {
  return ratio >= 1 ? `${times(ratio)} faster` : `${times(1 / ratio)} slower`;
}

function ms(value: number): string {
  return `${value >= 100 ? value.toFixed(0) : value} ms`;
}

const SUMMARY = MATCHUPS.map((m) => {
  const all = rows(m);
  const wins = all.filter((r) => r.ratio > 1).length;
  return { m, all, mean: geomean(all.map((r) => r.ratio)), wins };
});

function record(wins: number, total: number): string {
  if (wins === total) return `ahead on all ${total} programs`;
  return `ahead on ${wins} of ${total}, behind on ${total - wins}`;
}

export function Speed() {
  const [pick, setPick] = useState(0);
  if (SUMMARY.length === 0) return null;
  const shown = SUMMARY[pick];
  const total = shown.all.length;

  return (
    <section className="section speed" id="speed" aria-labelledby="speed-title">
      <div className="section__head">
        <p className="eyebrow">Fast</p>
        <h2 id="speed-title">
          {times(SUMMARY[0].mean)} faster than {SUMMARY[0].m.theirsLabel}
        </h2>
        <p className="section__lede">
          That is the geometric mean over the {total} programs in candela&apos;s benchmark suite,
          run from source. Compiled with <code>candela build</code>, it is ahead of LuaJIT with its
          JIT on in {SUMMARY[SUMMARY.length - 1].wins} of {total}. Pick a comparison to see each
          program.
        </p>
      </div>

      <div className="vs" role="group" aria-label="Comparison shown below">
        {SUMMARY.map((s, i) => (
          <button
            type="button"
            key={s.m.id}
            className="vs__card"
            aria-pressed={i === pick}
            onClick={() => setPick(i)}
          >
            <span className="vs__figure">{margin(s.mean)}</span>
            <span className="vs__rival">than {s.m.theirsLabel}</span>
            <span className="vs__how">{s.m.how}</span>
            <span className="vs__record">{record(s.wins, s.all.length)}</span>
          </button>
        ))}
      </div>

      <figure className="duel">
        <figcaption className="duel__title">
          <span className="duel__ours">{shown.m.oursLabel}</span> against{" "}
          <span className="duel__theirs">{shown.m.theirsLabel}</span>, per program, best margin
          first
        </figcaption>
        <ol className="duel__list">
          {shown.all.map((r) => {
            const slowest = Math.max(r.ours, r.theirs);
            const won = r.ratio > 1;
            return (
              <li className="duel__row" key={r.name}>
                <div className="duel__head">
                  <span className="duel__name">{r.name}</span>
                  <span className={`duel__margin${won ? "" : " duel__margin--lost"}`}>
                    {margin(r.ratio)}
                  </span>
                </div>
                <div className="duel__line">
                  <span
                    className="duel__bar duel__bar--ours"
                    style={{ "--share": Math.max(0.015, r.ours / slowest) } as React.CSSProperties}
                    aria-hidden="true"
                  />
                  <span className="duel__label duel__label--ours">
                    {shown.m.oursLabel} {ms(r.ours)}
                  </span>
                </div>
                <div className="duel__line">
                  <span
                    className="duel__bar duel__bar--theirs"
                    style={{ "--share": Math.max(0.015, r.theirs / slowest) } as React.CSSProperties}
                    aria-hidden="true"
                  />
                  <span className="duel__label">
                    {shown.m.theirsLabel} {ms(r.theirs)}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="bench__cap">
          Median wall-clock time, process start included; a shorter bar is faster. Headline figures
          are geometric means of the per-program ratios. {BENCH_SETUP} The programs, every column
          side by side and how to rerun them are in <a href={BENCH_URL}>BENCHMARKS.md</a>.
        </p>
      </figure>
    </section>
  );
}
