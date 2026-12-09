import { VSCODE_URL, doc } from "../data";

// What one install puts on the machine, as the commands a reader would type.
const TOOLS: { cmd: string; body: string; href: string }[] = [
  {
    cmd: "candela app.cdl",
    body: "Runs a file from source. With no file, candela opens a REPL.",
    href: doc("getting-started/running/"),
  },
  {
    cmd: "candela check",
    body: "Compiles the program and reports what is wrong, without running anything.",
    href: doc("reference/cli/"),
  },
  {
    cmd: "candela new / add / run",
    body: "Starts a project, adds packages from the registry with a lock file, and runs it.",
    href: doc("getting-started/packages/"),
  },
  {
    cmd: "candela build",
    body: "Writes a .cdlb artifact for candela-vm, with machine code for this platform or another one.",
    href: doc("reference/cli/"),
  },
  {
    cmd: "candela-lsp",
    body: "Diagnostics, hover, completion, go to definition, rename and quick fixes, from the same compiler your build uses.",
    href: doc(""),
  },
  {
    cmd: "std/",
    body: "The standard library, written in candela and installed as source you can read: JSON, files, HTTP, processes, regex and more.",
    href: doc("standard-library/overview/"),
  },
];

export function Toolchain() {
  return (
    <section className="section tools" id="tools" aria-labelledby="tools-title">
      <div className="section__head">
        <p className="eyebrow">Toolchain</p>
        <h2 id="tools-title">One install, everything you need to write it</h2>
        <p className="section__lede">
          The language server installs with the compiler. VS Code takes the{" "}
          <a href={VSCODE_URL}>extension</a> from the Marketplace or Open VSX; the clients for the
          JetBrains IDEs, Zed, Neovim and Helix build from the repository.
        </p>
      </div>
      <dl className="tools__list">
        {TOOLS.map((tool) => (
          <div className="tools__item" key={tool.cmd}>
            <dt>
              <a href={tool.href}>
                <code>{tool.cmd}</code>
              </a>
            </dt>
            <dd>{tool.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
