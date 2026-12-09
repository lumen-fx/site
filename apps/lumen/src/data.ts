// Landing content for Lumen. Code samples come from the generated module, read
// out of the lumen repo and the counter template at build time. Screenshots in
// public/shots/ are real Lumen apps from the lumen repo's apps/ directory,
// rendered by Lumen itself: `lumenc run <app> --headless --dpr 2`, then
// `lumenc screenshot`. Each has a 1x and a 2x WebP.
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

const DATAGRID = shot(
  "datagrid",
  "Market Watch",
  1400,
  900,
  "Market Watch, a Lumen app: a sidebar of views and a table of coin prices with 24 hour change and a trend bar per row.",
);
const NOTES = shot(
  "notes",
  "Margin",
  1000,
  720,
  "Margin, a Lumen app: a note list, a markdown editor, and a live preview in a light theme.",
);

export const HERO_BACK = DATAGRID;
export const HERO_FRONT = NOTES;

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

// Example apps from the lumen repo, each run and captured headless.
export interface GalleryApp {
  dir: string;
  body: string;
  shot: Shot;
}

export const GALLERY: GalleryApp[] = [
  {
    dir: "tracker",
    body: "A week of habits as a grid of toggles bound to signals, with derived totals in the header.",
    shot: shot(
      "tracker",
      "Streak",
      920,
      560,
      "Streak, a Lumen habit tracker: four habits by seven days of toggles, with check totals above.",
    ),
  },
  {
    dir: "kanban",
    body: "A kanban board with add, edit, move and live search. One array signal holds every card, and the lanes follow it.",
    shot: shot(
      "kanban",
      "Lanes",
      1040,
      720,
      "Lanes, a Lumen kanban board with Backlog, In progress and Done columns of cards.",
    ),
  },
  {
    dir: "music",
    body: "A music player. Declaring the lumen-audio module in lumen.toml gives its script playback.",
    shot: shot(
      "music",
      "Waveform",
      1080,
      760,
      "Waveform, a Lumen music player: playlists on the left, a track table, and a transport bar.",
    ),
  },
  {
    dir: "datagrid",
    body: "Live prices from the CoinGecko API in a table that builds only the rows in view.",
    shot: DATAGRID,
  },
  {
    dir: "notes",
    body: "A markdown editor with a live preview. Its script calls a small C library to parse each line.",
    shot: NOTES,
  },
];

// One save during a live run of Lanes: the filter was typed before the save.
export const RELOAD_BEFORE = shot(
  "kanban-before",
  "Lanes",
  1040,
  720,
  "Lanes before the save: the filter field holds grid, one card matches, and the New card button is amber.",
);
export const RELOAD_AFTER = shot(
  "kanban-after",
  "Lanes",
  1040,
  720,
  "Lanes after the save: the filter still holds grid and the same card shows; the button is pink and the lanes are tinted violet.",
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

// The same hello-world app in nine frameworks, from the guibench suite, sorted
// by startup. Medians of one run of the suite's defaults (20 launches for
// startup, 3 for memory) under a nested headless weston on an Intel Core
// i9-12900K under Arch Linux, with Lumen 0.0.12 from its release installer.
// Startup is exec to first frame in ms. Memory is idle PSS in MiB. Binary is
// the stripped on-disk size in MiB; for Lumen it is lumenc plus the engine
// library, the standard library and the script host the app loads. The
// toolkit rows link shared libraries the table does not count.
export interface BenchRow {
  framework: string;
  note?: string;
  startup: number;
  mem: number;
  binary: string;
  self?: boolean;
}

export const BENCH: BenchRow[] = [
  { framework: "Qt Widgets", note: "native", startup: 29, mem: 25, binary: "toolkit" },
  { framework: "GTK4", note: "native", startup: 60, mem: 45, binary: "toolkit" },
  { framework: "Slint", startup: 70, mem: 60, binary: "19.4" },
  { framework: "egui", startup: 74, mem: 59, binary: "18.6" },
  { framework: "Qt Quick", startup: 76, mem: 90, binary: "toolkit" },
  { framework: "Lumen", startup: 86, mem: 105, binary: "97.8", self: true },
  { framework: "iced", startup: 87, mem: 67, binary: "14.2" },
  { framework: "Flutter", startup: 121, mem: 94, binary: "5.1 + engine" },
  { framework: "Tauri", note: "webview", startup: 150, mem: 87, binary: "5.3 + webkit" },
];

// Lumen's frame time while scrolling a 10,000-row list at 1000 px/s, in ms,
// the median of the suite's 3 passes from the same run.
export const FRAME = [
  { key: "p50", ms: 16.6 },
  { key: "p95", ms: 17.5 },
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
