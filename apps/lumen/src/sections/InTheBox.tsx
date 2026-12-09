import { Section } from "../components/Section";
import { CAPABILITIES } from "../data";

// The work around an app that a framework either does or leaves to you.
export function InTheBox() {
  return (
    <Section
      id="box"
      kicker="In the box"
      title="The rest of a desktop app comes with it."
      lede="Menus, trays, accessibility, translations and packaging ship with Lumen and are documented beside the rest."
    >
      <div className="box">
        {CAPABILITIES.map((cap) => (
          <div className="box__col" key={cap.head}>
            <h3 className="box__head">{cap.head}</h3>
            <ul className="box__list">
              {cap.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="web">
        <div className="web__diagram" aria-hidden="true">
          <svg viewBox="0 0 420 120" role="presentation">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
              </marker>
            </defs>
            <rect x="6" y="38" width="112" height="44" rx="8" className="web__node" />
            <text x="62" y="65" textAnchor="middle" className="web__txt">your app</text>
            <path d="M118 52 C 170 52, 170 22, 222 22" className="web__edge" markerEnd="url(#arr)" />
            <path d="M118 68 C 170 68, 170 98, 222 98" className="web__edge" markerEnd="url(#arr)" />
            <rect x="226" y="2" width="188" height="40" rx="8" className="web__node" />
            <text x="320" y="27" textAnchor="middle" className="web__txt">lumenc run / package</text>
            <rect x="226" y="78" width="188" height="40" rx="8" className="web__node web__node--alt" />
            <text x="320" y="103" textAnchor="middle" className="web__txt">lumenc web</text>
          </svg>
        </div>
        <div className="web__copy">
          <h3>The same app at a URL.</h3>
          <p>
            <code>lumenc web</code> turns the app into a static site of real HTML, CSS and links.
            Every page arrives with its markup in it, so a search engine, a screen reader and a
            browser with scripting off all get the page. Nothing is drawn onto a canvas. <code>lumen-server</code> renders pages per request when you need it.
          </p>
        </div>
      </div>
    </Section>
  );
}
