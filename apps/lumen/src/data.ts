// Landing content for Lumen. Code samples come from the generated module, read
// out of the lumen repo and the counter template at build time. Screenshots in
// public/shots/ are rendered by Lumen itself, each from a headless run
// (`lumenc run <app> --headless --dpr 2`, then `lumenc screenshot`); Keystone's
// ran inside a headless weston so its game process could share frames with
// it. Each shot has a 1x and a 2x WebP.
import type { Lang } from "./lib/highlight";
import {
  COUNTER_CDL,
  COUNTER_CSS,
  COUNTER_LMN,
  CPP_SDK,
  PYTHON_SDK,
  RUST_SDK,
} from "./generated/examples";

export const REPO_URL = "https://github.com/lumen-fx/lumen";
export const APPS_URL = "https://github.com/lumen-fx/lumen/tree/main/apps";
export const DOCS_URL = "https://docs.lumenfx.dev/";
export const START_URL = "https://docs.lumenfx.dev/getting-started/first-app/";
export const RELEASES_URL = "https://github.com/lumen-fx/lumen/releases/latest";
export const CANDELA_URL = "https://candela.lumenfx.dev/";
export const LICENSE_URL = "https://github.com/lumen-fx/lumen/blob/main/LICENSE";
export const BENCH_URL = "https://github.com/lumen-fx/guibench";

export const INSTALL_CMD = "curl -fsSL https://lumenfx.dev/install.sh | sh";

export const MSI_URL =
  "https://github.com/lumen-fx/lumen/releases/latest/download/lumen-windows-x86_64.msi";
export const MSI_ARM_URL =
  "https://github.com/lumen-fx/lumen/releases/latest/download/lumen-windows-aarch64.msi";

// A screenshot. `w` and `h` are the 1x pixel size; the 2x file is double.
export interface Shot {
  src: string;
  w: number;
  h: number;
  alt: string;
  title: string;
}

const shot = (name: string, title: string, w: number, h: number, alt: string): Shot => ({
  src: `/shots/${name}`,
  title,
  w,
  h,
  alt,
});

const LOOKOUT = shot(
  "lookout",
  "Lookout",
  1440,
  900,
  "Lookout, a system monitor: CPU, memory, network and disk numbers with sparklines, CPU and memory history charts for the last minute, a bar for each of 24 cores, and a list of alert rules.",
);
const ARCLINE = shot(
  "arcline",
  "Arcline",
  1440,
  900,
  "Arcline, a multitrack audio player: four tracks of waveform clips under a moving playhead, the selected track's waveform with its length, peak and RMS, and a mixer with faders, pan and level meters.",
);
const QUARRY = shot(
  "quarry",
  "Quarry",
  1440,
  900,
  "Quarry, a code editor: a file tree and outline on the left, highlighted Rust with a minimap, and a terminal panel that has listed the project's source files.",
);

export const HERO_BACK = ARCLINE;
export const HERO_FRONT = LOOKOUT;

// Editors built on Lumen.
export const PIXL_URL = "https://github.com/lumen-fx/pixl";

export interface ProductionApp {
  name: string;
  body: string;
  link?: { href: string; label: string };
  shot: Shot;
}

export const PRODUCTION: ProductionApp[] = [
  {
    name: "Keystone",
    body: "A game editor for Bevy and Drift games, in development and not released yet. The game runs in its own process, and the Scene view shows the frames it renders on the GPU through Lumen's surface element, shared rather than copied. Around it: a hierarchy, an inspector for the game's own components, gizmos, and an asset browser.",
    shot: shot(
      "keystone",
      "Keystone",
      1440,
      900,
      "Keystone editing a Bevy game: a 3D courtyard with gems, slimes and a lava pool in the Scene view, a move gizmo on the selected Patrol Slime, the scene hierarchy on the left, the inspector with the slime's route and speed on the right, and an asset browser with model thumbnails below.",
    ),
  },
  {
    name: "pixl",
    body: "A pixel-art editor for animation and sprites, written with Lumen's Rust SDK: layers, frames and a timeline, a colour picker and palette, and panels that dock. Open source, with releases for Linux, macOS and Windows.",
    link: { href: PIXL_URL, label: "github.com/lumen-fx/pixl" },
    shot: shot(
      "pixl",
      "pixl",
      1440,
      900,
      "pixl editing an animated pixel-art worker carrying a ladder: the sprite at 800 percent, a timeline of 76 frames over four layers with tagged animations, and the sprite's palette beside the canvas.",
    ),
  },
];

export const COUNTER_SHOT = shot(
  "counter-before",
  "Counter",
  520,
  340,
  "The counter template running: a large 7 above a +1 button and a reset button.",
);

// The counter template's three files, as `lumenc new my-app counter` writes
// them.
export interface SourceFile {
  name: string;
  lang: Lang;
  code: string;
  note: string;
}

export const COUNTER_FILES: SourceFile[] = [
  {
    name: "main.lmn",
    lang: "lmn",
    code: COUNTER_LMN,
    note: "The window is a tree of tags. bind-text points the label at a signal.",
  },
  {
    name: "main.css",
    lang: "css",
    code: COUNTER_CSS,
    note: "Custom properties, classes and :focus, resolved by the cascade.",
  },
  {
    name: "main.cdl",
    lang: "script",
    code: COUNTER_CDL,
    note: "candela wires the clicks. Writing the signal updates the label.",
  },
];

// Apps in the gallery, each run and captured headless.
export interface GalleryApp {
  dir: string;
  body: string;
  shot: Shot;
}

export const GALLERY: GalleryApp[] = [
  {
    dir: "lookout",
    body: "A system monitor for Linux. It samples the kernel's counters every two seconds and charts CPU, memory, network and disk, lists every process with a way to end one, shows file system use, and checks alert rules.",
    shot: LOOKOUT,
  },
  {
    dir: "quarry",
    body: "A code editor. It opens a folder, highlights Rust, TOML and Markdown as you type, keeps an outline, a minimap and a problems list in step with the buffer, saves with Ctrl+S, and runs your shell in the folder.",
    shot: QUARRY,
  },
  {
    dir: "arcline",
    body: "A multitrack player for WAV files. Mute, solo, gain and pan change what you hear, the meters read the samples under the playhead, and you can import your own tracks.",
    shot: ARCLINE,
  },
];

// One save during a live run of Lookout.
export const RELOAD_BEFORE = shot(
  "lookout-before",
  "Lookout",
  1440,
  900,
  "Lookout before the save: the Processes view filtered for rust-analyzer, with one process selected and a blue accent.",
);
export const RELOAD_AFTER = shot(
  "lookout-after",
  "Lookout",
  1440,
  900,
  "Lookout after the save: the same view, filter and selection, with the accent turned green.",
);

// Drive Lumen from a host language instead of scripting it. Each sample is
// the quick start from that SDK's own source, fetched at build time.
export interface Sdk {
  name: string;
  install: string;
  blurb: string;
  lang: Lang;
  code: string;
}

export const SDKS: Sdk[] = [
  {
    name: "Rust",
    install: "lumenc new my-app rust",
    blurb: "The build script compiles the UI in src/ into the executable. Signals and handlers chain off the app.",
    lang: "script",
    code: RUST_SDK,
  },
  {
    name: "Python",
    install: "pip install lumenui",
    blurb: "Imported as lumen. Signals, element lookups and handlers on the runtime the toolchain installs.",
    lang: "script",
    code: PYTHON_SDK,
  },
  {
    name: "C++",
    install: "#include <lumen.hpp>",
    blurb: "One header over the C ABI, with a CMake target.",
    lang: "script",
    code: CPP_SDK,
  },
];

// What ships in the box, grouped. Every line is documented at
// docs.lumenfx.dev for the latest release.
export interface Capability {
  head: string;
  items: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    head: "Interface",
    items: [
      "Buttons, fields, toggles, sliders, tabs, dropdowns, date pickers",
      "Flexbox and CSS grid",
      "Menus, dialogs, popovers and tooltips",
      "Virtualized lists and grids",
      "Transitions, keyframes and springs",
      "Multi-page apps with real links",
    ],
  },
  {
    head: "Desktop",
    items: [
      "Native menus, tray icons and notifications",
      "Global hotkeys, file dialogs and the clipboard",
      "Drag and drop, and audio playback",
      "Docks, with panels popped out to windows",
      "Screen readers through AccessKit",
      "Fluent translations and right-to-left text",
    ],
  },
  {
    head: "Tooling",
    items: [
      "Hot reload of markup, CSS and script",
      "Devtools inside the window on F12",
      "Headless runs that click, type and screenshot in CI",
      "A language server, with VS Code and JetBrains extensions",
      "lumenc package: a folder that runs without Lumen installed",
      "Packaging for another OS from one machine",
    ],
  },
];

// Numbers from one run of the guibench suite under a nested headless weston on
// an Intel Core i9-12900K under Arch Linux, with Lumen 0.1.0 from its release
// archive and the bench apps scripted in candela. Every figure is a median and
// matches the suite's results.md for that run.
export const BENCH_VERSION = "0.1.0";
export const BENCH_DATE = "2026-12-10";

// The same hello-world app in nine frameworks, sorted by startup. Startup is
// process spawn to first frame in ms (20 launches). Memory is idle PSS in MiB
// (3 launches). Binary is the stripped on-disk size in MiB; for Lumen it is
// the whole folder `lumenc package` produces for hello (engine, runtime, Rust
// standard library, candela host, crash helper). The toolkit rows link shared
// libraries the table does not count.
export interface BenchRow {
  framework: string;
  note?: string;
  startup: number;
  mem: number;
  binary: string;
  self?: boolean;
}

export const BENCH: BenchRow[] = [
  { framework: "Qt Widgets", note: "native", startup: 30.4, mem: 24.6, binary: "toolkit" },
  { framework: "GTK4", note: "native", startup: 59.3, mem: 42.3, binary: "toolkit" },
  { framework: "Slint", startup: 71.8, mem: 49.4, binary: "19.4" },
  { framework: "Qt Quick", startup: 76.9, mem: 84.0, binary: "toolkit" },
  { framework: "egui", startup: 78.1, mem: 48.3, binary: "18.6" },
  { framework: "Lumen", startup: 92.4, mem: 89.9, binary: "43.5", self: true },
  { framework: "iced", startup: 96.1, mem: 57.6, binary: "14.2" },
  { framework: "Flutter", startup: 124.7, mem: 94.4, binary: "5.1 + engine" },
  { framework: "Tauri", note: "webview", startup: 153.7, mem: 78.7, binary: "5.3 + webkit" },
];

// Lumen's frame time while scrolling a 10,000-row list at 1000 px/s, in ms,
// the median of the suite's 3 passes from the same run.
export const FRAME = [
  { key: "p50", ms: 16.6 },
  { key: "p95", ms: 17.2 },
  { key: "p99", ms: 18.5 },
];
export const FRAME_BUDGET = 16.67;

// The toolchain archives each release publishes.
export const PLATFORMS =
  "Linux on x86_64, macOS on Apple silicon and Intel, Windows on x86_64 and Arm64.";

export const NOT_YET: string[] = [
  "Dragging dock panels between windows; they move by command",
  "iOS and Android",
  "All of web CSS: Lumen's is a subset aimed at application UI",
];
