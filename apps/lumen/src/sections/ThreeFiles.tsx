import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { Section } from "../components/Section";
import { Tabs } from "../components/Tabs";
import { Window } from "../components/Window";
import { COUNTER_FILES, COUNTER_SHOT } from "../data";

// The counter template, file by file, beside what it renders.
export function ThreeFiles() {
  const [active, setActive] = useState(0);
  const file = COUNTER_FILES[active];

  return (
    <Section
      id="write"
      kicker="What you write"
      title="Three short files make an app."
      lede={
        <>
          <code>lumenc new my-app counter</code> writes these, and <code>lumenc run my-app</code>{" "}
          opens this window. You need lumenc and nothing else; Rust does not have to be installed.
        </>
      }
    >
      <div className="files">
        <div className="files__code">
          <Tabs
            id="files"
            label="Counter template files"
            names={COUNTER_FILES.map((f) => f.name)}
            active={active}
            onSelect={setActive}
          />
          <div
            role="tabpanel"
            id="files-panel"
            aria-labelledby={`files-tab-${active}`}
            className="files__panel"
          >
            <p className="files__note">{file.note}</p>
            <CodeBlock code={file.code} lang={file.lang} label={`src/${file.name}`} />
          </div>
        </div>
        <figure className="files__result">
          <Window shot={COUNTER_SHOT} sizes="(max-width: 760px) 100vw, 420px" />
          <figcaption>The counter after seven clicks on +1.</figcaption>
        </figure>
      </div>
    </Section>
  );
}
