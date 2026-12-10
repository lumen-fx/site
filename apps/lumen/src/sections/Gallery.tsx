import { useState } from "react";
import { Section } from "../components/Section";
import { Tabs } from "../components/Tabs";
import { Window } from "../components/Window";
import { APPS_URL, GALLERY } from "../data";

// Apps built with Lumen, one at a time.
export function Gallery() {
  const [active, setActive] = useState(0);
  const app = GALLERY[active];

  return (
    <Section
      id="apps"
      kicker="Apps"
      title="Desktop software, drawn by Lumen."
      lede={
        <>
          Each one runs headless here and is captured with <code>lumenc screenshot</code>.
        </>
      }
    >
      <div className="gallery">
        <Tabs
          id="gallery"
          label="Apps"
          names={GALLERY.map((g) => g.shot.title)}
          active={active}
          onSelect={setActive}
          className="gallery__tabs"
        />
        <div
          role="tabpanel"
          id="gallery-panel"
          aria-labelledby={`gallery-tab-${active}`}
          className="gallery__panel"
        >
          <Window
            key={app.dir}
            shot={app.shot}
            className="gallery__window"
            sizes="(max-width: 1000px) 100vw, 860px"
          />
          <div className="gallery__info">
            <p className="gallery__body">{app.body}</p>
            <a className="gallery__src" href={`${APPS_URL}/${app.dir}`}>
              Source
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
