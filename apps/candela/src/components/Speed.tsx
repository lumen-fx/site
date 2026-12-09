import { BENCH_COLUMNS, BENCH_ROWS, BENCH_SETUP, BENCH_URL } from "../data";

// The benchmark table from BENCHMARKS.md, drawn as bars. Every column the
// repository reports is here, LuaJIT with its JIT on included, and the
// sentence above the chart is counted from the same rows, so the page cannot
// claim more than the table shows.

// Columns by role. The table names them; look them up rather than trusting
// their order.
const col = (name: string) => BENCH_COLUMNS.findIndex((c) => c.toLowerCase() === name.toLowerCase());
const SOURCE = col("Candela");
const VM = col("candela-vm");
const PYTHON = col("Python 3");
const LUA_OFF = col("LuaJIT (-joff)");
const LUA_JIT = col("LuaJIT");

function wins(ours: number, theirs: number): number {
  if (ours < 0 || theirs < 0) return 0;
  return BENCH_ROWS.filter((r) => r.times[ours] < r.times[theirs]).length;
}

// "all 11 programs" or "8 of the 11 programs".
function count(n: number): string {
  const total = BENCH_ROWS.length;
  return n === total ? `all ${total}` : `${n} of the ${total}`;
}

function ms(value: number): string {
  return value >= 100 ? value.toFixed(0) : value.toString();
}

export function Speed() {
  const overPython = wins(SOURCE, PYTHON);
  const overLuaOff = wins(SOURCE, LUA_OFF);
  const vmOverJit = wins(VM, LUA_JIT);

  return (
    <section className="section speed" id="speed" aria-labelledby="speed-title">
      <div className="section__head">
        <p className="eyebrow">Fast</p>
        <h2 id="speed-title">Quick for an interpreter, quicker compiled</h2>
        <p className="section__lede">
          Run from source, candela beat Python 3 on {count(overPython)} programs in its benchmark
          suite, and LuaJIT with its JIT off on {count(overLuaOff)}. Compiled with{" "}
          <code>candela build</code>, the functions the code generator handles run as machine code,
          and <code>candela-vm</code> beat LuaJIT with its JIT on in {count(vmOverJit)}.
        </p>
      </div>

      <figure className="bench">
        <ul className="bench__legend" aria-label="Legend">
          {BENCH_COLUMNS.map((name, i) => (
            <li key={name} className={`bench__key bench__key--${i}`}>
              {name}
            </li>
          ))}
        </ul>

        <table className="bench__table">
          <caption className="visually-hidden">
            Median wall-clock time in milliseconds, lower is faster
          </caption>
          <thead className="visually-hidden">
            <tr>
              <th scope="col">Program</th>
              {BENCH_COLUMNS.map((name) => (
                <th scope="col" key={name}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BENCH_ROWS.map((row) => {
              const slowest = Math.max(...row.times);
              return (
                <tr key={row.name} className="bench__row">
                  <th scope="row" className="bench__name">
                    {row.name}
                  </th>
                  {row.times.map((t, i) => (
                    <td key={i} className={`bench__cell bench__cell--${i}`}>
                      <span
                        className="bench__bar"
                        style={{ width: `${Math.max(0.6, (t / slowest) * 100)}%` }}
                        aria-hidden="true"
                      />
                      <span className="bench__value">
                        <span className="visually-hidden">{BENCH_COLUMNS[i]}: </span>
                        {ms(t)} ms
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>

        <figcaption className="bench__cap">
          Median wall-clock time, process start included; lower is faster. Each row is scaled to its
          slowest run. {BENCH_SETUP} The programs and how to rerun them are in{" "}
          <a href={BENCH_URL}>BENCHMARKS.md</a>.
        </figcaption>
      </figure>
    </section>
  );
}
