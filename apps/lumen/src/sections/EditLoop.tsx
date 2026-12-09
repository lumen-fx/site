import { Section } from "../components/Section";
import { Window } from "../components/Window";
import { RELOAD_AFTER, RELOAD_BEFORE } from "../data";

const DIFF = `:root {
-  --accent: #5b8cff;
-  --s-a:    #5b8cff;
-  --card:   #111621;
-  --ink:    #0a0d13;
+  --accent: #e879f9;
+  --s-a:    #e879f9;
+  --card:   #17111f;
+  --ink:    #0f0b16;
}`;

// One save, captured from a live headless run of the Lookout example.
export function EditLoop() {
  return (
    <Section
      id="reload"
      kicker="The edit loop"
      title="Save the file. Keep your place."
      lede="lumenc run watches your markup, CSS and scripts. A save updates the open window: signal values carry over, and an element with an id keeps its typed text and scroll position."
    >
      <div className="reload">
        <figure className="reload__pane">
          <Window shot={RELOAD_BEFORE} sizes="(max-width: 860px) 100vw, 520px" />
          <figcaption>
            <span className="reload__step">1</span> Chart <code>checkout-api</code> over 6 hours
            and acknowledge an incident.
          </figcaption>
        </figure>
        <div className="reload__save">
          <pre className="reload__diff" aria-label="The CSS edit, as a diff">
            {DIFF.split("\n").map((line, i) => (
              <span
                key={i}
                className={
                  line.startsWith("-") ? "diff-del" : line.startsWith("+") ? "diff-add" : undefined
                }
              >
                {line}
                {"\n"}
              </span>
            ))}
          </pre>
          <p>
            <span className="reload__step">2</span> Save <code>main.css</code>.
          </p>
        </div>
        <figure className="reload__pane">
          <Window shot={RELOAD_AFTER} sizes="(max-width: 860px) 100vw, 520px" />
          <figcaption>
            <span className="reload__step">3</span> New colours, in the canvas charts too. The
            service, the range and the incident keep their state.
          </figcaption>
        </figure>
      </div>
      <p className="section__aside">
        A save that does not parse or compile leaves the last working version running, and a
        banner names the file, line and column. Press F12 for devtools inside the window: the live
        element tree, signal values and network requests.
      </p>
    </Section>
  );
}
