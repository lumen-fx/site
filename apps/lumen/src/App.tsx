import { LumenMark } from "./components/LumenMark";
import { CANDELA_URL, DOCS_URL, REPO_URL } from "./data";
import { EditLoop } from "./sections/EditLoop";
import { Gallery } from "./sections/Gallery";
import { GetStarted } from "./sections/GetStarted";
import { Hero } from "./sections/Hero";
import { InTheBox } from "./sections/InTheBox";
import { Languages } from "./sections/Languages";
import { Measured } from "./sections/Measured";
import { Production } from "./sections/Production";
import { ThreeFiles } from "./sections/ThreeFiles";

export function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <a className="topbar__brand" href="#top" aria-label="Lumen, back to top">
          <LumenMark size={22} />
          <span>Lumen</span>
        </a>
        <nav className="topbar__links" aria-label="Site">
          <a href="#apps" className="topbar__wide">
            Apps
          </a>
          <a href="#start" className="topbar__wide">
            Install
          </a>
          <a href={DOCS_URL}>Docs</a>
          <a href={CANDELA_URL}>candela</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </header>
      <main id="main">
        <span id="top" />
        <Hero />
        <Production />
        <ThreeFiles />
        <Gallery />
        <EditLoop />
        <Languages />
        <InTheBox />
        <Measured />
        <GetStarted />
      </main>
    </>
  );
}
