# Atom — A Headless Web Deconstructor

> Ingest any production website. Deconstruct it 1:1 into atomic layout primitives.
> Render it as an editable, normalized wireframe organism. Manipulate the *constraints*,
> not the pixels.

Atom is a **reverse compiler for the web**. You point it at `stripe.com`; it executes the
real page, captures computed geometry and style, and de-compiles the noisy DOM into a strict,
typed graph of layout primitives (`FlexContainer`, `GridContainer`, `TextPrimitive`, …). The
graph is the source of truth. Everything you see — wireframe, 3D perspective "organism" view,
constraint inspector — is a *projection* of that graph.

The thesis: **frontend is just frontend.** What matters is the disciplined atomic structure
underneath — spacing, gridding, alignment, the mathematical relationships that hold a layout
together. Atom makes those relationships *directly manipulable* at button-speed, so design
becomes a dynamic, experimental act instead of a pixel-pushing one.

## The core loop (the "Reverse Function")

```
[URL] → Capture (Playwright) → Normalize/Compile (Rust→WASM) → Primitive Graph (SurrealDB)
      → Live Session (Convex) → Projections (DOM wireframe · Three.js organism · WebGPU SDF)
      → Direct manipulation of constraints (Taffy + Cassowary) → Re-project → Export
```

## What you can do with the graph

- **Layer toggles, at button-speed** — strip to monochrome X-ray, toggle color, layout-only,
  spacing-only, typography, shadows. View Transitions animate every toggle.
- **Switch grid placements and intersections instantly** — re-solve layout live via Taffy +
  Cassowary in WASM. No reload, no recompile.
- **Edit constraints, not values** — `Width ≤ Parent − 40`, `Strength: Required`. Drag a node
  out of its parent; the DAG re-solves and snaps.
- **Tokenize** — extracted literal colors/fonts cluster into swappable design-system tokens.
- **Export** — back to the canonical AST (JSON), or codegen clean React + Tailwind.

## Documentation

| Doc | What it pins down |
|---|---|
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | System topology, monorepo layout, the SurrealDB/Convex boundary, the WASM core. |
| [`docs/PRIMITIVE-SPEC.md`](docs/PRIMITIVE-SPEC.md) | The atomic primitive language + AST schema. **The contract everything depends on.** |
| [`docs/STACK.md`](docs/STACK.md) | Every named library and the one job it owns (resolves the StyleX/UnoCSS/Tachyons overlap). |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Phased vertical slices. What ships first and why. |

## Status

**Planning.** No code yet — the build is gated on the NVIDIA NIM credentials. Phases 0–5 do
not require NIM and can start immediately; AI enrichment (Phase 6) is where NIM lands.
