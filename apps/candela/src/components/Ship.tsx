import { doc } from "../data";

// How a program leaves the developer's machine, drawn as the three things it
// passes through. The arrows are CSS; nothing here is an image.
export function Ship() {
  return (
    <section className="section ship" id="ship" aria-labelledby="ship-title">
      <div className="section__head">
        <p className="eyebrow">Small</p>
        <h2 id="ship-title">Ship the program, not the compiler</h2>
        <p className="section__lede">
          <code>candela build</code> compiles a program and everything it imports into one{" "}
          <code>.cdlb</code> file. <code>candela-vm</code> runs it. The runtime is about 1 MiB and
          links no parser, compiler or REPL, so a user gets the program and the small thing that runs
          it. <code>candela build --stage dist</code> lays both out in one directory, ready to copy.
        </p>
        <p className="section__links">
          <a href={doc("getting-started/running/")}>Running and building programs</a>
          <a href={doc("reference/artifacts/")}>The .cdlb format</a>
        </p>
      </div>

      <ol className="flow" aria-label="From source to a shipped program">
        <li className="flow__step">
          <span className="flow__tag">source</span>
          <code className="flow__name">app.cdl</code>
          <span className="flow__body">plus the modules it imports</span>
        </li>
        <li className="flow__step flow__step--tool">
          <span className="flow__tag">on your machine</span>
          <code className="flow__name">candela build</code>
          <span className="flow__body">parse, type-check, optimise, generate machine code</span>
        </li>
        <li className="flow__step">
          <span className="flow__tag">artifact</span>
          <code className="flow__name">app.cdlb</code>
          <span className="flow__body">bytecode for everything, machine code where it can</span>
        </li>
        <li className="flow__step flow__step--hot">
          <span className="flow__tag">on theirs</span>
          <code className="flow__name">candela-vm</code>
          <span className="flow__body">about 1 MiB, no compiler inside</span>
        </li>
      </ol>
    </section>
  );
}
