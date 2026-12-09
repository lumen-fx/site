# Contributing

Issues and pull requests are welcome.

Doc content is not here. The Lumen and Candela docs live in their product
repos and are pulled in at build time, so a wording, example, or page fix goes
to that repo. This repo holds the two landings, the docs build, and the
deploy.

## Building

Needs [uv](https://docs.astral.sh/uv/), Node with npm, and git.

```sh
scripts/build.sh
```

That writes `dist/apex/`, `dist/candela/`, and `dist/docs/`. To work on one
landing with hot reload:

```sh
npm --prefix apps/lumen install && npm --prefix apps/lumen run dev
```

The docs build clones each product at its latest release, like CI. Set
`LUMEN_REV` or `CANDELA_REV` to build another rev (for example `main`), or
`LUMEN_DOCS_SRC` or `CANDELA_DOCS_SRC` to read a checkout on disk.
`scripts/prebuild.py` lists the variables that point at sources.

The Candela landing also needs candela compiled to WebAssembly, which its
playground runs. `scripts/fetch_candela_wasm.py` takes it from a candela release;
to build against a local candela instead, run `wasm-pack build --target web` in
that checkout and point the site at the result:

```sh
CANDELA_WASM_DIR=~/candela/pkg scripts/build.sh
```

Code samples on both landings are read out of the product repos by
`scripts/fetch_examples.py`, and every Candela sample the playground runs has
to be a whole program that compiles in the browser build, which has no file
system: no `import` beyond the standard library modules it carries. The
Candela build (`npm run build` in `apps/candela`) runs those samples through
the fetched runtime with `apps/candela/scripts/run-examples.mjs`, writes what
they printed to `src/generated/outputs.ts`, and fails if one stops compiling.
Edit the sample where it lives; the generated modules here are outputs.

The screenshots on the Lumen landing are example apps from the lumen repo's
`apps/` directory, rendered by Lumen. To retake one, run the app headless with
MCP enabled in its `lumen.toml` (`[mcp] simulate = true`), capture it, and
save a 1x and a 2x WebP in `apps/lumen/public/shots/`:

```sh
lumenc run apps/kanban --headless --dpr 2 &
lumenc screenshot kanban.png --port 7878
```

## Pull requests

Build the target you touched before opening the pull request, and say what you
checked. Pull requests build in CI but do not deploy; pushing to `main`
deploys.

Everything ships as static files. A change that needs a server, a redirect
worker, or a runtime API needs an issue first.
