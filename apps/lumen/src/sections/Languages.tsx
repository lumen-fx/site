import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { Section } from "../components/Section";
import { Tabs } from "../components/Tabs";
import { CANDELA_URL, SDKS } from "../data";

// Script the app in candela, or own it from a program in another language.
export function Languages() {
  const [active, setActive] = useState(0);
  const sdk = SDKS[active];

  return (
    <Section
      id="languages"
      kicker="Languages"
      title="Script it, or drive it from your own code."
    >
      <div className="langs">
        <div className="langs__candela">
          <h3>
            <a href={CANDELA_URL}>candela</a>
          </h3>
          <p>
            The scripting language every template uses: small and typed. <code>lumenc run</code>{" "}
            compiles it from source with hot reload, and a packaged app ships it as bytecode.
          </p>
          <p className="langs__muted">
            Rhai and Lua scripts still run, and are deprecated. An app can mix languages; they
            share state through signals.
          </p>
        </div>
        <div className="langs__sdks">
          <h3>SDKs</h3>
          <p>Own the state and the handlers from Rust, Python or C++. The markup and CSS stay the same.</p>
          <Tabs
            id="sdk"
            label="SDK"
            names={SDKS.map((s) => s.name)}
            active={active}
            onSelect={setActive}
          />
          <div role="tabpanel" id="sdk-panel" aria-labelledby={`sdk-tab-${active}`}>
            <p className="langs__blurb">
              <code>{sdk.install}</code> {sdk.blurb}
            </p>
            <CodeBlock code={sdk.code} lang={sdk.lang} label={`${sdk.name} SDK`} />
          </div>
        </div>
      </div>
    </Section>
  );
}
