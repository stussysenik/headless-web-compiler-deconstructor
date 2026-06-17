# Architecture

Atom is a **reverse compiler**. The discipline of a compiler applies directly: a *frontend*
(capture + parse), a strict *intermediate representation* (the primitive graph / AST), a set of
*passes* (normalization, layout solving, constraint extraction, semantic enrichment), and
*backends* (the projections you render and the code you export).

The single most important rule in this codebase:

> **The Primitive Graph (AST) is the only contract.** Capture writes it. Every projection,
> solver, exporter, and AI pass reads and rewrites *it* — never the live DOM, never each other.
> See [`PRIMITIVE-SPEC.md`](PRIMITIVE-SPEC.md).

## 1. Pipeline (the Reverse Function)

```
┌────────────┐   ┌──────────────────┐   ┌────────────────────────┐   ┌──────────────┐
│  Capture   │ → │   Compile (Rust)  │ → │   Primitive Graph (IR) │ → │ Session/Live │
│ Playwright │   │  parse→normalize  │   │  SurrealDB (graph DB)  │   │   Convex     │
│  (TS/Node) │   │  →layout→constrain│   │   nodes + RELATE edges │   │  reactive    │
└────────────┘   └──────────────────┘   └────────────────────────┘   └──────┬───────┘
                                                                             │
                          ┌──────────────────────────────────────────────────┘
                          ▼
        ┌───────────────────────────────────────────────────────────────┐
        │                     Projections (apps/web)                     │
        │  DOM/SVG wireframe  ·  Three.js "organism"  ·  WebGPU SDF       │
        │  Topology Outliner  ·  Constraint & Token Inspector            │
        └───────────────────────────────────────────────────────────────┘
                          │  edits = constraint mutations
                          ▼  re-solve in WASM (Taffy + Cassowary), re-project
                       Export → AST JSON  |  React + Tailwind codegen
```

### Phase 1 — Capture (TypeScript / Playwright)
Headless Playwright fully evaluates the target: runs scripts, settles animations to resting
state, pierces Shadow DOM. An injected walker records, **per meaningful node**:
`getComputedStyle` (full), `getBoundingClientRect` (exact geometry), tag/role, text content,
and the parent/child relationship. Output is a raw **Capture Snapshot** (JSON) — *not* the AST
yet. Capture is dumb on purpose: it records reality, it does not interpret it.

### Phase 2 — Compile (Rust → WASM)
The heavy, CPU-bound work. A modern page is tens of thousands of nodes; this is where Rust
earns its place. Passes, in order:
1. **Parse / clean** raw markup structure (`tl` or `html5ever`).
2. **Normalize** — collapse noisy tags (`div/section/span/custom-elements`) into the strict
   primitive vocabulary using geometry + computed-display heuristics.
3. **Layout solve** — feed normalized boxes through **Taffy** (Flexbox/Grid) to recover the
   intended layout model rather than absolute pixels.
4. **Constrain** — derive **Cassowary** constraints (`casuarius` crate) describing the
   relationships between a node and its parent/siblings (alignment, gaps, max/min, strength).
5. **Tokenize** — extract literal colors/fonts/radii and bucket them for later token clustering.

Compiled to **WebAssembly** via `wasm-bindgen`. The *same* crate runs (a) server-side during
ingestion and (b) in the browser for live re-solving when the user edits a constraint. One
solver, two call sites — the live-edit path never diverges from the ingest path.

### Phase 3 — Persist (SurrealDB, system of record)
The immutable extracted artifact lives in SurrealDB as a true graph:
- **Nodes** = primitives (typed rows).
- **Edges** (`RELATE`) = `contained_by`, `aligned_to`, `styled_by`, `tokenized_as`.
This is exactly what the **Topology Outliner** reads — containment and inheritance, not visual
stacking. Graph traversals (`->contained_by->`) are first-class, which is why SurrealDB over a
document store for the artifact.

### Phase 4 — Session / Live (Convex)
SurrealDB holds the *committed* artifact; Convex holds the *live editing session*: presence,
in-flight constraint mutations, pipeline telemetry state, multiplayer cursors. A session
**hydrates** from a SurrealDB snapshot, edits accumulate reactively in Convex, and **commit**
writes the new graph back to SurrealDB. Convex is TS-native so the AST types are shared
verbatim between mutations and the canvas.

## 2. The SurrealDB ↔ Convex boundary (why both)

| | SurrealDB | Convex |
|---|---|---|
| Role | System of record for the **immutable extracted graph** | **Live editing session** layer |
| Shape | Multi-model graph (`RELATE` edges) | Reactive documents + functions |
| Reads | Topology Outliner, exporters, AI passes | Canvas, presence, telemetry, inspector |
| Lifecycle | Written once per ingest, rewritten on commit | Continuous during an editing session |
| Why it wins | Graph traversals over the primitive DAG | Turnkey real-time sync + shared TS types |

This is a deliberate two-store design, not redundancy: **artifact vs. session**. If a single
store ever proves sufficient, collapsing toward Convex-only is the cheaper retreat — but the
graph-traversal ergonomics for the Outliner are worth the second store.

## 3. Monorepo layout

```
.
├── apps/
│   ├── web/              # React canvas/editor (Vite). React Aria + UnoCSS/CVA.
│   └── ingest/           # Playwright capture service (Node/TS). Emits Capture Snapshots.
├── crates/
│   ├── deconstructor/    # Core Rust compiler: parse→normalize→taffy→cassowary→AST.
│   └── deconstructor-wasm/ # wasm-bindgen bindings consumed by apps/web.
├── packages/
│   ├── primitives/       # Shared TS types for the AST — the contract. Mirrors the Rust types.
│   ├── ai/               # Vercel AI SDK + NVIDIA NIM enrichment passes (Phase 6).
│   └── canvas/           # Renderer backends (DOM/SVG, Three.js, WebGPU) behind one interface.
├── convex/               # Convex schema + functions (session layer).
├── db/
│   └── schema.surql      # SurrealDB schema + RELATE edge definitions.
└── docs/
```

Tooling: **pnpm workspaces + Turborepo** for the JS/TS side, **Cargo** for crates,
`wasm-pack`/`wasm-bindgen` bridging the two. Type parity between `packages/primitives` (TS) and
`crates/deconstructor` (Rust) is enforced by codegen (`ts-rs` emits TS types from the Rust
structs) so the contract can never silently drift.

## 4. State, effects & reactivity (front-end)

- **Effect** owns *processing & effects*: calls into the WASM re-solver, data loads, and the
  ingest/compile orchestration are Effect programs — typed errors, DI services, structured
  concurrency, retries. It also owns *most* streams: ingestion telemetry (a `PubSub` the
  pipeline publishes to, read as a `Stream`) and SurrealDB live feeds (scoped `Stream`s with
  automatic unsubscribe-on-teardown). Convex's own React reactivity owns its feeds — no stream
  library needed there.
- **RxJS** is *scoped to the interaction layer only*: high-frequency pointer/drag/gesture
  events debounced/throttled into constraint mutations — the one place its operator ergonomics
  beat Effect.Stream.
- **XState** owns *modal* state: the ingestion pipeline machine (`idle → capturing → compiling
  → graphing → ready → error`) driving the telemetry bar, and the editor-mode machine
  (`inspect ↔ edit-constraint ↔ token-edit`). Finite, explicit, no boolean soup.
- **View Transitions API** owns *projection swaps*: every layer toggle (X-ray↔color,
  layout-only, spacing, typography, shadows) animates as a native transition.

The boundary: Effect = "what's being processed and what can fail," XState = "what mode we're
in," RxJS = "high-frequency input flowing in," View Transitions = "how the visible projection
changes." No overlap.

## 5. Where AI lives (Phase 6 — gated on NVIDIA NIM)

AI is an **enrichment pass over the AST, never the spine.** Via the **Vercel AI SDK** pointed at
**NVIDIA NIM** endpoints:
- **Semantic labeling** — "this `FlexContainer` is a *nav*, this cluster is a *card*."
- **Token clustering** — collapse 47 extracted hex values into `--brand-primary` and friends.
- **Naming** — human-readable names for primitives and tokens.

Every AI pass is a pure `AST → AST` transform that *adds* annotations; if NIM is down, the
pipeline still produces a fully usable (un-annotated) graph. Later, the same passes are exposed
over **MCP** so external agents can drive deconstruction.
