import { useCallback, useRef } from "react";
import { CandelaMark } from "./components/CandelaMark";
import { Embed } from "./components/Embed";
import { InstallCommand } from "./components/Install";
import { Mistake } from "./components/Mistake";
import { Playground, type PlaygroundHandle } from "./components/Playground";
import { Ship } from "./components/Ship";
import { Speed } from "./components/Speed";
import { Toolchain } from "./components/Toolchain";
import {
  BROKEN,
  DOCS_URL,
  KEEL_URL,
  LICENSE_URL,
  LUMEN_URL,
  NOTICE_URL,
  RELEASES_URL,
  REPO_URL,
  VERSION,
  doc,
} from "./data";

export function App() {
  const playground = useRef<PlaygroundHandle | null>(null);

  // "Fix it in the playground": open the broken program in its own tab and
  // bring the editor into view.
  const openMistake = useCallback(() => {
    playground.current?.open(BROKEN);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("playground")
      ?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
    window.setTimeout(
      () => document.getElementById(`src-${BROKEN.id}`)?.focus({ preventScroll: true }),
      still ? 0 : 450,
    );
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="top">
        <a className="top__brand" href="/">
          <CandelaMark size={24} />
          <span>candela</span>
        </a>
        <nav className="top__nav" aria-label="Sections and elsewhere">
          <a className="top__wide" href="#typed">
            Typed
          </a>
          <a className="top__wide" href="#speed">
            Fast
          </a>
          <a className="top__wide" href="#ship">
            Small
          </a>
          <a className="top__wide" href="#embed">
            Embed
          </a>
          <a href={DOCS_URL}>Docs</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__pitch">
            <p className="eyebrow">
              <a href={RELEASES_URL}>{VERSION ? `candela ${VERSION}` : "Latest release"}</a>
              <span className="eyebrow__sep" aria-hidden="true">
                /
              </span>
              Apache-2.0
            </p>
            <h1 id="hero-title">
              Reads like a script.
              <br />
              Fails like a compiler.
            </h1>
            <p className="hero__lede">
              candela is a small, statically typed scripting language with Rust-like syntax. The
              compiler checks every type before the first line runs, and you rarely have to write
              one. Run a file from source, embed it in a Rust program, or compile it and ship a
              runtime of about 1 MiB.
            </p>
            <InstallCommand />
            <p className="hero__links">
              <a className="btn btn--accent" href={doc("getting-started/hello-world/")}>
                Get started
              </a>
              <a className="btn btn--quiet" href={DOCS_URL}>
                Documentation
              </a>
            </p>
          </div>

          <div className="hero__try">
            <Playground ref={playground} />
            <p className="hero__try-note">
              Each program is an example from the documentation. Edit one and press Run, and candela,
              compiled to WebAssembly, compiles and runs it in this tab. The browser build carries
              part of the standard library; files, processes and the network need an install.
            </p>
          </div>
        </section>

        <Mistake onOpen={openMistake} />
        <Speed />
        <Ship />
        <Embed />
        <Toolchain />

        <section className="section closing" id="install" aria-labelledby="install-title">
          <h2 id="install-title">Install candela</h2>
          <p className="section__lede">
            One command puts the compiler, <code>candela-vm</code>, the language server and the
            standard library on your machine. Then write <code>hello.cdl</code> and run{" "}
            <code>candela hello.cdl</code>.
          </p>
          <InstallCommand />
          <p className="hero__links">
            <a className="btn btn--accent" href={doc("getting-started/hello-world/")}>
              Get started
            </a>
            <a className="btn btn--quiet" href={doc("getting-started/install/")}>
              Install options
            </a>
            <a className="btn btn--quiet" href={RELEASES_URL}>
              Releases
            </a>
          </p>
        </section>
      </main>

      <footer className="foot">
        <p>
          candela is pre-1.0, so the language still changes between releases. The documentation
          lists what to change for each release that breaks something.
        </p>
        <p>
          Apache-2.0 (<a href={LICENSE_URL}>licence</a>). candela began as a fork of{" "}
          <a href={KEEL_URL}>keel</a> by Horace Hoff (<a href={NOTICE_URL}>notice</a>).
        </p>
        <p>
          candela is also the scripting language of <a href={LUMEN_URL}>Lumen</a>, a UI framework.
        </p>
      </footer>
    </>
  );
}
