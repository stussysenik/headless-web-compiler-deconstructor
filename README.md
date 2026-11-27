# Atom

A reverse compiler that turns a live website into a typed graph of layout primitives.

**Reviewed 2026-11-27** · 2026-06-17 → 2026-06-17 · 1 commit

- **What it is** — Vite/React editor chrome plus four design docs; the compiler itself is still a specification.
- **Focus** — Capture computed geometry and style, then edit the constraints that hold a layout together.
- **Learning outcome** — Read a page as `FlexContainer`, `GridContainer`, and `TextPrimitive` nodes instead of a noisy DOM.
- **Innovation** — One typed graph feeds every view — wireframe, 3D organism, inspector — so a constraint edit re-solves all of them.
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — planning-only commit; no rendered app has shipped yet.

## Run

```bash
pnpm dev
pnpm build
pnpm typecheck
```

## Details

- Planned pipeline: Playwright capture → Rust/WASM normalization → SurrealDB graph → Convex session → Taffy + Cassowary solving. AI enrichment waits on NVIDIA NIM credentials.
