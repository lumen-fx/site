import { Section } from "../components/Section";
import { BENCH_DATE, BENCH_URL, BENCH_VERSION, FRAME, FRAME_BUDGET } from "../data";

// The numbers, with how they were taken and where to reproduce them.
export function Measured() {
  return (
    <Section
      id="measured"
      kicker="Measured"
      title="Numbers you can rerun."
      lede="How smoothly Lumen scrolls ten thousand rows, measured with the open guibench suite against the release archive."
    >
      <div className="measured">
        <figure className="frames">
          <figcaption>
            Frame time, 10,000-row list scrolled at 1000 px/s
            <span>
              One 60 Hz frame is {FRAME_BUDGET} ms. Medians of 3 passes with Lumen {BENCH_VERSION},
              measured {BENCH_DATE} on an Intel Core i9-12900K, Arch Linux, nested headless weston.
            </span>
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
      </div>
      <p className="section__aside">
        Run it yourself: <a href={BENCH_URL}>guibench</a> builds the app from source and prints the
        same numbers.
      </p>
    </Section>
  );
}
