import { Section } from "../components/Section";
import { Window } from "../components/Window";
import { PRODUCTION } from "../data";

// Editors built on Lumen outside its repo, each with what it is and whether
// you can get it.
export function Production() {
  return (
    <Section
      id="production"
      kicker="Built on Lumen"
      title="Two editors run on it today."
      lede="Keystone and pixl are full desktop editors built on Lumen by Lumen's author. Both screenshots are the apps themselves, rendered by Lumen."
    >
      <div className="prod">
        {PRODUCTION.map((app) => (
          <figure className="prod__item" key={app.name}>
            <Window shot={app.shot} className="prod__window" sizes="(max-width: 1000px) 100vw, 1100px" />
            <figcaption className="prod__cap">
              <h3 className="prod__name">{app.name}</h3>
              <p className="prod__body">{app.body}</p>
              {app.link ? (
                <a className="prod__link" href={app.link.href}>
                  {app.link.label}
                </a>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
