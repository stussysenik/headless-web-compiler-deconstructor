# Stack — one job per tool

The stack is locked (your call). Several tools overlap on paper; this doc assigns each **one
non-overlapping responsibility** so we never end up with two tools fighting over the same job.
That overlap-resolution is the whole point of this file — read it before adding a dependency.

## Languages & core

| Tool | The one job it owns |
|---|---|
| **Rust** | The compiler core: parse → normalize → layout-solve → constrain → tokenize. All CPU-bound graph work. |
| **TypeScript** | Orchestration (Playwright capture), the editor app, Convex functions, the AST contract. |
| **Effect** (TS) | The processing/effects runtime: pipeline orchestration (capture→compile→persist), typed errors, DI services, structured concurrency, retries, and *most* streams (telemetry, SurrealDB live feeds). The TS-side spine. |
| **WebAssembly** (`wasm-bindgen`/`wasm-pack`) | Ships the Rust core into the browser so live re-solves use the *same* code as ingest. |
| **Taffy** (Rust) | Flexbox/Grid layout solving — recovers the intended layout model from captured boxes. |
| **Cassowary** (`casuarius`, Rust) | Relational constraint solving — turns editable constraints back into geometry. |
| **`tl` / `html5ever`** (Rust) | Structural parse of captured markup before normalization. |
| **`ts-rs`** (Rust) | Emits TS types from Rust structs so `packages/primitives` can't drift from the core. |

## Data

| Tool | The one job it owns |
|---|---|
| **SurrealDB** | System of record for the **immutable extracted graph** (nodes + `RELATE` edges). |
| **Convex** | The **live editing session**: presence, in-flight mutations, telemetry, multiplayer. |
| **Playwright** | Headless execution + computed-style/geometry capture. Produces Capture Snapshots. |

## Front-end — styling (one pipeline)

The chrome is styled by **one atomic pipeline**, not two. StyleX was evaluated and dropped:
its compile-time deterministic merge is genuinely nice, but it's a different philosophy (typed
style *objects*) that mismatches CVA's class-string composition and UnoCSS attributify. StyleX
and UnoCSS are *peer* atomic generators — one can't "organize" the other; stacking both plus
CVA would mean three composition models on one element. One mental model wins.

| Tool | The one job it owns |
|---|---|
| **UnoCSS** | The single on-demand atomic engine. **Attributify mode on.** Generates only used classes. Owns the light-theme token layer via its `theme` + CSS custom properties. |
| **CVA** (class-variance-authority) | The typed component-variant API — `button({ size, intent })`. This is the organizational layer (it fills the role StyleX's typing would). |
| **`cn()`** | Deterministic class-conflict resolution (last-wins merge) — the replacement for StyleX's compile-time merge guarantee. |
| **UnoCSS `shortcuts`** | Named, reusable atom combos (`btn`, `panel`, `card`). |

> Preset/vocabulary: **wind/default (Tailwind-style class names)** — CVA's ecosystem assumes
> them, so it's the coherent pairing. Tachyons remains available later as a UnoCSS *dialect*
> (a preset swap), not a second runtime, if the functional vocabulary is ever preferred.

> Rule: **all chrome styling → UnoCSS (+ CVA for variants, `cn` for merges).** Never hand-write
> a raw stylesheet; never add a second atomic-CSS pipeline.

Note: the **deconstructed website's** styling is *not* CSS — it's `Presentation` token refs in
the AST, rendered by the canvas backends. UnoCSS styles Atom's own UI, never the target site.

## Front-end — behavior & rendering

| Tool | The one job it owns |
|---|---|
| **React** | The application shell and panel UI. |
| **React Aria Components** | Accessible, unstyled primitives for all interactive chrome (menus, sliders, dialogs, trees in the Outliner, the constraint inspector controls). Styled by UnoCSS/CVA. |
| **XState** | Modal/finite state: the ingestion pipeline machine + the editor-mode machine. |
| **RxJS** | **Scoped to the interaction layer only**: high-frequency pointer/drag/gesture streams debounced into constraint mutations — the one place its operator ergonomics beat Effect.Stream. Effect owns every other stream; Convex's own reactivity owns its feeds. |
| **View Transitions API** | Native animated swaps between projection modes (X-ray↔color, layer toggles). |
| **Three.js** | The 3D "organism" perspective view — DOM depth-stacked as a navigable wireframe. |
| **WebGL/WebGPU + SDF** | The infinite, lossless-zoom canvas backend (advanced phase). Same AST contract as the others. |

## AI (Phase 6 — gated on NVIDIA NIM)

| Tool | The one job it owns |
|---|---|
| **Vercel AI SDK** | The client/runtime for all model calls (streaming, tool calls, structured output). |
| **NVIDIA NIM** | The inference endpoints behind the AI SDK. Semantic labeling, token clustering, naming. |
| **MCP** (later) | Exposes the deconstruction passes as tools so external agents can drive Atom. |

## Native-first bias

Per your direction, prefer platform primitives before libraries: **View Transitions API**,
**CSS Grid/Flex/Container Queries/`:has()`**, **CSS custom properties** for the light-theme
token layer, **WebGPU** where available (WebGL fallback), **ResizeObserver/IntersectionObserver**
for canvas reactivity. Reach for a dependency only when the native primitive genuinely can't
carry the weight.
