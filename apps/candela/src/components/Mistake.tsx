import { Ansi } from "../lib/ansi";
import { BROKEN, doc } from "../data";
import { CodeBlock } from "./CodeBlock";

// The claim a typed scripting language has to prove: a mistake is reported
// before anything runs. The report is the one the compiler printed for this
// program when the page was built.
export function Mistake({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="section mistake" id="typed" aria-labelledby="typed-title">
      <div className="section__head">
        <p className="eyebrow">Typed</p>
        <h2 id="typed-title">Mistakes stop at the compiler</h2>
        <p className="section__lede">
          candela reads and type-checks the whole program, imports included, before the first line
          runs. You rarely write a type: the compiler works out that <code>name</code> holds an{" "}
          <code>int</code> here, and adding it to a string is an error with the line, the spans and
          the types that do fit. Nothing runs until it is fixed.
        </p>
        <p className="section__links">
          <button type="button" className="btn btn--quiet" onClick={onOpen}>
            Fix it in the playground
          </button>
          <a href={doc("reference/errors/")}>Every error the compiler reports</a>
        </p>
      </div>

      <div className="mistake__pair">
        <CodeBlock code={BROKEN.code} label={BROKEN.file} />
        <figure className="report">
          <figcaption className="report__bar">candela {BROKEN.file}</figcaption>
          <pre className="report__text" tabIndex={0}>
            <Ansi text={BROKEN.output} />
          </pre>
        </figure>
      </div>
    </section>
  );
}
