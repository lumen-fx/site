import { DYLIB, EMBED_RUST, doc } from "../data";
import { CodeBlock } from "./CodeBlock";

// The two directions candela talks to native code: a Rust program hosting
// scripts, and a script calling a C library.
export function Embed() {
  return (
    <section className="section embed" id="embed" aria-labelledby="embed-title">
      <div className="section__head">
        <p className="eyebrow">Embeddable</p>
        <h2 id="embed-title">Script your Rust program, call your C library</h2>
      </div>

      <div className="embed__grid">
        <div className="embed__item">
          <h3>A Rust host</h3>
          <p>
            Register Rust functions the script can call, compile the source once, and call its
            functions by name while the interpreter keeps its state. Or link{" "}
            <code>candela-vm</code> alone and load a prebuilt <code>.cdlb</code>, with no compiler
            in your binary.
          </p>
          <CodeBlock code={EMBED_RUST} label="main.rs" />
          <p className="embed__more">
            <a href={doc("integration/embedding/")}>Embedding candela in Rust</a>
          </p>
        </div>

        <div className="embed__item">
          <h3>A C library, no glue code</h3>
          <p>
            Declare the functions you want in a <code>dylib</code> block and call them like any
            other. The compiler opens the library, resolves each symbol and builds the call, so
            there is no binding layer to write or generate.
          </p>
          <CodeBlock code={DYLIB} label="zlib.cdl" />
          <p className="embed__more">
            <a href={doc("integration/c-libraries/")}>Dynamic C libraries</a>
          </p>
        </div>
      </div>
    </section>
  );
}
