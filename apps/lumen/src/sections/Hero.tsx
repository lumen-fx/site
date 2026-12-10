import { InstallLine } from "../components/InstallLine";
import { Window } from "../components/Window";
import { DOCS_URL, HERO_BACK, HERO_FRONT, MSI_ARM_URL, MSI_URL, REPO_URL, START_URL } from "../data";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 className="hero__title" id="hero-title">
          Native desktop apps, written as markup and CSS.
        </h1>
        <p className="hero__lede">
          Lumen draws your app's window itself, on the GPU or the CPU, with no browser engine
          and no JavaScript runtime in its core. An app that needs a web page or a JavaScript
          library declares the webview or js module, and only that app carries it. Save a file
          while the app runs and the window updates in place.
        </p>
        <InstallLine />
        <p className="hero__note">
          For Linux and macOS. On Windows, run the installer for{" "}
          <a href={MSI_URL} download>
            x86_64
          </a>{" "}
          or{" "}
          <a href={MSI_ARM_URL} download>
            Arm64
          </a>
          .
        </p>
        <p className="hero__actions">
          <a className="btn btn--lit" href={START_URL}>
            Build your first app
          </a>
          <a className="btn" href={DOCS_URL}>
            Docs
          </a>
          <a className="btn" href={REPO_URL}>
            GitHub
          </a>
        </p>
      </div>

      <figure className="hero__stage">
        <div className="hero__windows">
          <Window
            shot={HERO_BACK}
            eager
            className="hero__back"
            sizes="(max-width: 1000px) 100vw, 720px"
          />
          <Window
            shot={HERO_FRONT}
            eager
            className="hero__front"
            sizes="(max-width: 1000px) 60vw, 420px"
          />
        </div>
        <figcaption className="hero__cap">
          Drawn by Lumen and captured from a headless run.
        </figcaption>
      </figure>
    </section>
  );
}
