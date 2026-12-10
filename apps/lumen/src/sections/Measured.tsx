import { Section } from "../components/Section";
import { BENCH, BENCH_DATE, BENCH_URL, BENCH_VERSION, FRAME, FRAME_BUDGET } from "../data";

const MAX_STARTUP = Math.max(...BENCH.map((r) => r.startup));

// The numbers, with how they were taken and where to reproduce them.
export function Measured() {
  return (
    <Section
      id="measured"
      kicker="Measured"
      title="Numbers you can rerun."
      lede="Frame time while scrolling ten thousand rows, and the same hello-world app in nine frameworks, started the same way. Both come from the open guibench suite."
    >
      <div className="measured">
        <figure className="frames">
          <figcaption>
            Frame time, 10,000-row list scrolled at 1000 px/s
            <span>One 60 Hz frame is {FRAME_BUDGET} ms. Medians of 3 passes.</span>
          </figcaption>
          {FRAME.map((p) => (
            <div className="frames__row" key={p.key}>
              <span className="frames__key">{p.key}</span>
              <span className="frames__track">
                <span
                  className="frames__bar"
                  style={{ width: `${Math.min(100, (p.ms / (FRAME_BUDGET * 1.2)) * 100)}%` }}
                />
                <span
                  className="frames__budget"
                  style={{ left: `${(1 / 1.2) * 100}%` }}
                  aria-hidden="true"
                />
              </span>
              <span className="frames__val">{p.ms.toFixed(1)} ms</span>
            </div>
          ))}
        </figure>

        <figure className="startup">
          <figcaption>
            Hello world, spawn to first frame
            <span>
              Medians of 20 launches for startup and 3 for idle memory (PSS). Binary is the
              stripped size; toolkit rows link shared libraries it does not count.
            </span>
          </figcaption>
          <table>
            <thead>
              <tr>
                <th scope="col">Framework</th>
                <th scope="col" className="startup__barcol">
                  Startup (ms)
                </th>
                <th scope="col">Idle MiB</th>
                <th scope="col">Binary MiB</th>
              </tr>
            </thead>
            <tbody>
              {BENCH.map((row) => (
                <tr key={row.framework} className={row.self ? "startup__self" : undefined}>
                  <th scope="row">
                    {row.framework}
                    {row.note ? <span className="startup__note">{row.note}</span> : null}
                  </th>
                  <td className="startup__barcol">
                    <span className="startup__cell">
                      <span className="startup__bar">
                        <span style={{ width: `${(row.startup / MAX_STARTUP) * 100}%` }} />
                      </span>
                      <span className="startup__num">{row.startup.toFixed(1)}</span>
                    </span>
                  </td>
                  <td>{row.mem.toFixed(1)}</td>
                  <td>{row.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>
      <p className="section__aside">
        Lumen {BENCH_VERSION}, measured {BENCH_DATE} on an Intel Core i9-12900K under Arch Linux, in
        a nested headless weston. Lumen's binary is the lumenc toolchain with its engine library and
        the Rust standard library, because the apps run through lumenc rather than as a packaged app.
        Lumen and iced start in times the suite cannot tell apart, and so do Qt Quick and egui. Run
        it yourself: <a href={BENCH_URL}>guibench</a> builds every entry from source and prints the
        same tables.
      </p>
    </Section>
  );
}
