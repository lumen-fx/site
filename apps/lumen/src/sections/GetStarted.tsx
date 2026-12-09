import { InstallLine } from "../components/InstallLine";
import { Section } from "../components/Section";
import {
  CANDELA_URL,
  DOCS_URL,
  LICENSE_URL,
  MSI_ARM_URL,
  MSI_URL,
  NOT_YET,
  PLATFORMS,
  RELEASES_URL,
  REPO_URL,
  START_URL,
} from "../data";

const STEPS = [
  { cmd: "lumenc new my-app counter", body: "Write the counter template to my-app/." },
  { cmd: "lumenc run my-app", body: "Open it. Edit any file in my-app/src and watch the window follow." },
  { cmd: "lumenc package my-app", body: "Get a folder you can copy to a machine without Lumen." },
];

export function GetStarted() {
  return (
    <Section id="start" kicker="Get started" title="From install to a running window in three commands.">
      <div className="start">
        <div className="start__steps">
          <InstallLine />
          <p className="start__note">
            On Windows, run the installer for{" "}
            <a href={MSI_URL} download>
              x86_64
            </a>{" "}
            or{" "}
            <a href={MSI_ARM_URL} download>
              Arm64
            </a>
            . It is not signed yet, so Windows warns before it runs.
          </p>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.cmd}>
                <code>{s.cmd}</code>
                <span>{s.body}</span>
              </li>
            ))}
          </ol>
          <p className="hero__actions">
            <a className="btn btn--lit" href={START_URL}>
              Build your first app
            </a>
            <a className="btn" href={DOCS_URL}>
              Docs
            </a>
            <a className="btn" href={RELEASES_URL}>
              Releases
            </a>
          </p>
        </div>
        <div className="start__scope">
          <h3>Runs on</h3>
          <p>{PLATFORMS}</p>
          <h3>Not yet</h3>
          <ul>
            {NOT_YET.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="start__muted">
            Lumen is before 1.0, and its APIs change between releases.
          </p>
        </div>
      </div>
      <footer className="foot">
        <span>
          MPL-2.0. <a href={LICENSE_URL}>Licence</a>, <a href={REPO_URL}>source</a>.
        </span>
        <span>
          The scripting language has its own site: <a href={CANDELA_URL}>candela</a>.
        </span>
      </footer>
    </Section>
  );
}
