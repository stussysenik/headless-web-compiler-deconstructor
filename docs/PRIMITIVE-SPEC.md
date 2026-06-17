# The Primitive Spec — Atom's Intermediate Representation

This is **the contract**. Capture produces it, the Rust compiler refines it, SurrealDB stores
it, Convex mutates it, every renderer projects it, every exporter serializes it, every AI pass
annotates it. If you change this file, you change everything. Treat it like a public API.

Design principle, stolen from Figma and Tailwind: **separate layout structure (padding, gap,
alignment, constraints) from content presentation (color, stroke, type, shadow).** Layout is
the skeleton; presentation is a swappable skin. The "Black & White X-Ray" mode is just
*rendering the skeleton without the skin* — it requires no special data path because the two
are already separate in the model.

## The primitive vocabulary

Noisy web tags collapse into a small, strict set. Everything is one of:

| Primitive | Collapsed from | Carries |
|---|---|---|
| `FlexContainer` | `div/section/nav/header/...` with `display:flex` | direction, justify, align, gap, wrap |
| `GridContainer` | elements with `display:grid` | template rows/cols, areas, gaps, auto-flow |
| `StackContainer` | block-flow containers (normal flow) | direction (block), gap (margin-collapse-derived) |
| `TextPrimitive` | text-bearing leaf (`p/span/h1/a/...`) | text, type token ref, line box geometry |
| `ImagePrimitive` | `img/svg/video/canvas`, CSS background-image | intrinsic size, object-fit, src descriptor |
| `ShapePrimitive` | decorative/empty boxes (dividers, fills) | geometry, radii, fill/stroke token refs |
| `RootPrimitive` | the document / viewport frame | viewport size, scroll extent |

Choice of container type is a **compile decision** from computed `display` + geometry, not from
the tag. A `<ul>` that computes to grid becomes a `GridContainer`.

## Node schema

```ts
// packages/primitives/src/ast.ts — mirrored 1:1 from the Rust structs via ts-rs.

export type PrimitiveKind =
  | "Root" | "Flex" | "Grid" | "Stack" | "Text" | "Image" | "Shape";

export interface Geometry {
  /** Captured absolute rect from getBoundingClientRect (px, pre-normalization). */
  rect: { x: number; y: number; width: number; height: number };
  /** Box-model spacing, in px, as captured. */
  padding: BoxEdges;
  margin: BoxEdges;
  border: BoxEdges;
}
export interface BoxEdges { top: number; right: number; bottom: number; left: number }

/** Layout = the skeleton. Renderable in X-ray mode with zero presentation. */
export type Layout =
  | { type: "Flex"; direction: "row" | "column"; justify: Align; align: Align;
      gap: number; wrap: boolean }
  | { type: "Grid"; templateColumns: TrackSize[]; templateRows: TrackSize[];
      columnGap: number; rowGap: number; autoFlow: "row" | "column" | "dense";
      placement?: GridPlacement }   // ← the thing we switch "at button speed"
  | { type: "Stack"; direction: "block"; gap: number }
  | { type: "Leaf" };               // Text/Image/Shape carry no child layout

export type Align = "start" | "center" | "end" | "stretch" | "space-between" | "space-around";
export type TrackSize =
  | { unit: "fr"; value: number } | { unit: "px"; value: number }
  | { unit: "minmax"; min: TrackSize; max: TrackSize } | { unit: "auto" };
export interface GridPlacement { columnStart: number; columnEnd: number;
  rowStart: number; rowEnd: number }

/** Presentation = the skin. Stripped entirely in X-ray mode. All values are TOKEN REFS,
 *  not literals — literals live in the token table so they can be globally swapped. */
export interface Presentation {
  fill?: TokenRef;        // background color/gradient token
  stroke?: TokenRef;      // border color token
  text?: TokenRef;        // type token (family/size/weight/leading)
  radius?: TokenRef;      // border-radius token
  shadow?: TokenRef;      // box-shadow token
  opacity?: number;
}
export type TokenRef = { token: string };  // e.g. { token: "color/brand-primary" }

export interface PrimitiveNode {
  id: string;                 // stable id; survives re-solves
  kind: PrimitiveKind;
  layout: Layout;             // how THIS node arranges its children
  geometry: Geometry;         // captured ground truth (the 1:1 anchor)
  presentation: Presentation; // token refs only
  constraints: Constraint[];  // Cassowary relationships to parent/siblings
  text?: string;              // Text primitives only
  image?: ImageDescriptor;    // Image primitives only
  semantic?: SemanticTag;     // AI-added annotation (Phase 6), optional
  childIds: string[];         // resolved via `contained_by` edges in SurrealDB
}
```

## Constraints (Cassowary)

Edits target constraints, never raw geometry. The solver (Taffy for layout model + Cassowary
for relational constraints, both in the WASM core) turns constraints back into geometry for
rendering.

```ts
export interface Constraint {
  id: string;
  lhs: ConstraintTerm;             // e.g. node.width
  op: "==" | "<=" | ">=";
  rhs: ConstraintExpr;             // e.g. parent.width - 40
  strength: "required" | "strong" | "medium" | "weak";
}
export type ConstraintTerm =
  { ref: "self" | "parent" | { sibling: string }; attr: BoxAttr };
export type BoxAttr = "x" | "y" | "width" | "height" | "left" | "right"
  | "top" | "bottom" | "centerX" | "centerY";
export type ConstraintExpr =
  | { term: ConstraintTerm } | { const: number }
  | { op: "+" | "-" | "*"; a: ConstraintExpr; b: ConstraintExpr };
```

Example — "hero text locked to horizontal center of parent, required":
```ts
{ lhs: { ref: "self", attr: "centerX" }, op: "==",
  rhs: { term: { ref: "parent", attr: "centerX" } }, strength: "required" }
```

## The token table (design-system layer)

Extracted literals are deduplicated into a per-document token table. Presentation refs point
here. Swapping a token re-skins every node that references it — instantly, with no graph edit.

```ts
export interface TokenTable {
  color: Record<string, string>;   // "brand-primary" -> "#635bff"
  type: Record<string, TypeToken>; // "heading-xl" -> {family, size, weight, leading}
  radius: Record<string, number>;
  shadow: Record<string, string>;
  space: Record<string, number>;   // the spacing scale recovered from gaps/padding
}
```

## Why this shape

- **1:1 fidelity** — `geometry.rect` is the captured ground truth; any re-solve is validated
  against it, so "deconstruct the 1:1 of any website" is a checkable property, not a vibe.
- **Layout/skin separation** — every toggle mode (monochrome, color, layout-only, spacing,
  type, shadow) is a render-time filter over `layout` vs `presentation`. No mode needs its own
  data.
- **Graph-native** — `childIds` + edge kinds map straight onto SurrealDB `RELATE`.
- **Solver-ready** — `constraints` feed Cassowary directly; `layout` feeds Taffy directly.
- **Token-swappable** — branding becomes a table edit, which is the "dynamic branding design
  system" endgame.
