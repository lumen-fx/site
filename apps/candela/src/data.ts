// Landing content for candela. Every code sample comes from the candela
// documentation at build time (scripts/fetch_examples.py), and every output
// shown beside one was printed by the runtime this page ships
// (scripts/run-examples.mjs), so neither can drift from the release.
import {
  BENCH_SETUP,
  BENCH_TABLE,
  DYLIB,
  EMBED_RUST,
  ERRORS_AS_VALUES,
  FUNCTIONS,
  GENERICS,
  PATTERNS,
  TASTE,
} from "./generated/examples";
import { BROKEN_REPORT, BROKEN_SOURCE, OUTPUTS } from "./generated/outputs";
import { RUNTIME_SOURCE } from "./generated/runtime";

export const REPO_URL = "https://github.com/lumen-fx/candela";
export const DOCS_URL = "https://docs.lumenfx.dev/candela/";
export const RELEASES_URL = "https://github.com/lumen-fx/candela/releases/latest";
export const LUMEN_URL = "https://lumenfx.dev/";
export const LICENSE_URL = "https://github.com/lumen-fx/candela/blob/main/LICENSE";
export const NOTICE_URL = "https://github.com/lumen-fx/candela/blob/main/NOTICE";
export const KEEL_URL = "https://github.com/horacehoff/keel";
export const BENCH_URL = "https://github.com/lumen-fx/candela/blob/main/BENCHMARKS.md";
export const VSCODE_URL = "https://marketplace.visualstudio.com/items?itemName=lumen-fx.candela";

export const doc = (page: string) => `${DOCS_URL}${page}`;

// install.sh is served from this site's own root (see the CI packaging step).
export const INSTALL_CMD = "curl -fsSL https://candela.lumenfx.dev/install.sh | sh";

// The Windows installer, attached to every release under this name.
export const MSI_URL =
  "https://github.com/lumen-fx/candela/releases/latest/download/candela-windows-x86_64.msi";

// "v0.3.1" when the runtime came from a release; empty for a local build,
// and then the page names no version.
export const VERSION = RUNTIME_SOURCE.startsWith("candela v")
  ? RUNTIME_SOURCE.slice("candela ".length)
  : "";

// How long a program may run in the browser before the runtime is stopped.
export const RUN_TIMEOUT_MS = 5000;

export interface Sample {
  id: string;
  tab: string;
  file: string;
  code: string;
  output: string;
  docs: string;
  /** The sample is meant to be rejected by the compiler. */
  fails?: boolean;
}

export const SAMPLES: Sample[] = [
  { id: "taste", tab: "A taste", file: "shapes.cdl", code: TASTE, output: OUTPUTS.TASTE, docs: doc("") },
  {
    id: "patterns",
    tab: "Patterns",
    file: "grade.cdl",
    code: PATTERNS,
    output: OUTPUTS.PATTERNS,
    docs: doc("language/control-flow/#patterns"),
  },
  {
    id: "errors",
    tab: "Errors as values",
    file: "sum.cdl",
    code: ERRORS_AS_VALUES,
    output: OUTPUTS.ERRORS_AS_VALUES,
    docs: doc("language/error-handling/"),
  },
  {
    id: "generics",
    tab: "Generics",
    file: "first.cdl",
    code: GENERICS,
    output: OUTPUTS.GENERICS,
    docs: doc("language/generics/"),
  },
  {
    id: "functions",
    tab: "Functions",
    file: "apply.cdl",
    code: FUNCTIONS,
    output: OUTPUTS.FUNCTIONS,
    docs: doc("language/functions/"),
  },
];

// The hello-world program from the docs with its string swapped for a number,
// and the report the compiler printed for it.
export const BROKEN: Sample = {
  id: "mistake",
  tab: "A mistake",
  file: "hello.cdl",
  code: BROKEN_SOURCE,
  output: BROKEN_REPORT,
  docs: doc("reference/errors/"),
  fails: true,
};

export { BENCH_SETUP, DYLIB, EMBED_RUST };

// The benchmark table from BENCHMARKS.md: a header row, then one row per
// program with a median time in milliseconds per column.
export interface BenchRow {
  name: string;
  times: number[];
}

export const BENCH_COLUMNS: string[] = BENCH_TABLE[0].slice(1);
export const BENCH_ROWS: BenchRow[] = BENCH_TABLE.slice(1).map((row) => ({
  name: row[0].replace(/`/g, ""),
  times: row.slice(1).map(Number),
}));
