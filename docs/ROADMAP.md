# Roadmap — vertical slices

Principle: **each phase ships something that runs end-to-end.** No phase is pure scaffolding.
The AST contract ([`PRIMITIVE-SPEC.md`](PRIMITIVE-SPEC.md)) is built first because every later
phase plugs into it; after that, each projection/solver/exporter is an independent upgrade
behind that one contract.

NIM is only needed at **Phase 6**. Phases 0–5 unblock immediately.

---

### Phase 0 — Skeleton & contract  *(no AI, no canvas, no DB server)*
- pnpm + Turborepo monorepo; Cargo workspace; `wasm-pack` bridge.
- `packages/primitives`: the AST types from the spec.
- `crates/deconstructor`: empty crate with the Rust structs + `ts-rs` codegen wired so TS types
  are generated, proving type parity end-to-end.
- `db/schema.surql`: node tables + `RELATE` edge definitions.
- **Ships:** `pnpm build` green, generated TS types match Rust, schema loads into a local
  SurrealDB. The contract is real and enforced.

### Phase 1 — The Spine  *(the demo that proves the Reverse Function)*
- `apps/ingest`: Playwright walks a URL → Capture Snapshot (computed style + rects).
- `crates/deconstructor`: parse → normalize → emit a first AST (layout types from `display`,
  geometry from rects; constraints stubbed, tokens = raw literals).
- Persist the graph to SurrealDB.
- `apps/web`: render the AST as a **DOM/SVG black-&-white wireframe** + the **Topology
  Outliner** tree (React Aria tree, StyleX). XState pipeline machine drives the telemetry bar.
- **Ships:** paste `stripe.com` → see its normalized monochrome wireframe + structure tree.
  *No SDF, no Cassowary, no Three.js yet.*

### Phase 2 — Layout intelligence  *(button-speed gridding)*
- Taffy in the WASM core: re-solve layout from the AST in-browser.
- Cassowary (`casuarius`): derive + edit constraints; the Constraint Inspector (React Aria).
- Live re-solve on edit via RxJS-debounced mutations; switch grid placements/intersections and
  see the layout snap without reload.
- **Ships:** drag a node out of its parent → DAG re-solves and re-projects live.

### Phase 3 — The toggle suite  *(layout-first design discipline)*
- Render-time filters over `layout` vs `presentation`: monochrome ↔ color, layout-only,
  spacing-only, typography, shadows — in that workflow order (layout, gaps, fonts, then color).
- Each toggle animated via the **View Transitions API**.
- Token table + Token Inspector: cluster extracted literals, swap a token → global re-skin.
- **Ships:** the full layer-toggle workflow and instant token swapping.

### Phase 4 — The organism  *(Three.js perspective view)*
- `packages/canvas`: a Three.js backend rendering the graph as depth-stacked wireframe layers —
  the "organism" you can orbit to read structure spatially.
- Same AST contract as the DOM backend; switching views is choosing a renderer, not reshaping
  data.
- **Ships:** toggle between flat wireframe and 3D organism view of the same site.

### Phase 5 — Collaboration  *(Convex session layer)*
- Sessions hydrate from a SurrealDB snapshot; edits accumulate in Convex with presence +
  multiplayer cursors; **commit** writes the graph back to SurrealDB.
- **Ships:** two people edit the same deconstructed site's constraints in real time.

### Phase 6 — AI enrichment  *(NVIDIA NIM + Vercel AI SDK — gated)*
- `packages/ai`: pure `AST → AST` passes — semantic labeling (`nav`, `card`, `hero`), token
  clustering/naming. Degrades cleanly if NIM is unavailable.
- **Ships:** deconstructed graphs come back semantically labeled with named tokens.

### Phase 7 — Backends & export  *(advanced surface area)*
- WebGPU SDF canvas backend (infinite lossless zoom); WebGL fallback.
- Exporters: canonical AST JSON; clean React + Tailwind codegen (a serializer over the AST).
- MCP server exposing the deconstruction passes as agent-callable tools.
- **Ships:** export to code, infinite-zoom canvas, agent-drivable via MCP.

---

## Cut lines / risk notes
- **WebGPU SDF is deliberately last.** It's the highest-effort, lowest-marginal-value-to-prove
  piece; the DOM/SVG and Three.js backends already exercise the contract. Don't lead with it.
- **Cassowary fidelity is the research risk.** Deriving *good* constraints from arbitrary
  captured geometry is hard. Phase 1 ships with stubbed constraints so the spine isn't blocked
  on solving this; Phase 2 is where we invest in heuristics.
- **Two-store complexity (Surreal + Convex) is real.** If session needs never exceed what
  Convex documents can model, collapsing to Convex-only is the sanctioned simplification.
