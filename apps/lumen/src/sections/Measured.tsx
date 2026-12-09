import { Section } from "../components/Section";
import { BENCH, BENCH_URL, FRAME, FRAME_BUDGET } from "../data";

const MAX_STARTUP = Math.max(...BENCH.map((r) => r.startup));

// The numbers, with how they were taken and where to reproduce them.
export function Measured() {
  return (
    <Section
      id="measured"
      kicker="Measured"
      title="Numbers you can rerun."
      lede="Frame time while scrolling ten thousand rows, and the same hello-world app in nine frameworks, started the same way. Both come from the open guibench suite, with Lumen 0.0.12 as its installer ships it."
    >
      <div className="measured">
        <figure className="frames">
          <figcaption>
            Frame time, 10,000-row list scrolled at 1000 px/s
            <span>One 60 Hz frame is {FRAME_BUDGET} ms.</span>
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
              <span className="frames__val">{p.ms} ms</span>
            </div>
          ))}
        </figure>

        <figure className="startup">
          <figcaption>
            Hello world, exec to first frame
            <span>Medians. Intel Core i9-12900K, Arch Linux, nested headless weston.</span>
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
                      <span className="startup__num">{row.startup}</span>
                    </span>
                  </td>
                  <td>{row.mem}</td>
                  <td>{row.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      </div>
      <p className="section__aside">
        Run it yourself: <a href={BENCH_URL}>guibench</a> builds every entry from source and prints
        the same table. Lumen's binary column is lumenc with the engine library, the standard
        library and the script host; "toolkit" rows link shared libraries the table does not count.
        Lumen and iced start in times the suite cannot tell apart.
      </p>
    </Section>
  );
}
