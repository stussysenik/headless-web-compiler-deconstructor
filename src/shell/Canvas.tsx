import { WIRE, type WireBox } from '../data/specimen'
import type { Kind } from '../components/ui'

export type Mode = 'xray' | 'color' | 'layout' | 'spacing' | 'type'

const VB = { x: -34, y: -28, w: 914, h: 600 } // design 0..880 × 0..560 + ruler gutters

const KIND_FILL: Record<Kind, string> = {
  Root: 'transparent',
  Flex: 'var(--accent)',
  Grid: 'var(--accent)',
  Stack: 'var(--ink-3)',
  Text: 'var(--ok)',
  Image: 'var(--warn)',
  Shape: 'var(--accent)',
}

/** Horizontal dimension line with end caps + centered monospace label. */
function DimX({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  const mid = (x1 + x2) / 2
  return (
    <g className="text-accent-ink">
      <line x1={x1} y1={y - 4} x2={x1} y2={y + 4} stroke="currentColor" strokeWidth={1} />
      <line x1={x2} y1={y - 4} x2={x2} y2={y + 4} stroke="currentColor" strokeWidth={1} />
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="currentColor" strokeWidth={1} />
      <rect x={mid - 16} y={y - 8} width={32} height={16} rx={3} fill="var(--surface-high)" />
      <text
        x={mid}
        y={y + 3.5}
        textAnchor="middle"
        className="font-mono"
        fontSize={10.5}
        fill="currentColor"
      >
        {label}
      </text>
    </g>
  )
}

function Box({ b, mode }: { b: WireBox; mode: Mode }) {
  const colorMode = mode === 'color' || mode === 'type'
  const stroke = b.selected ? 'var(--accent)' : 'var(--xray)'
  const sw = b.selected ? 1.6 : 1
  const fill =
    b.selected && mode !== 'color'
      ? 'var(--accent)'
      : colorMode
        ? KIND_FILL[b.kind]
        : 'var(--xray-fill)'
  const fillOpacity = b.selected && mode !== 'color' ? 0.06 : colorMode ? 0.07 : mode === 'spacing' ? 0 : 0.5

  if (b.lines) {
    // Text leaf — render baselines, not a hollow box. Emphasized in `type` mode.
    const lineColor = mode === 'color' || mode === 'type' ? 'var(--ok)' : 'var(--ink-4)'
    const op = mode === 'type' ? 1 : 0.8
    return (
      <g>
        {b.lines.map((l, i) => (
          <rect
            key={i}
            x={b.x}
            y={l.y}
            width={l.w}
            height={mode === 'type' ? 4 : 3}
            rx={1.5}
            fill={lineColor}
            opacity={op}
          />
        ))}
      </g>
    )
  }

  return (
    <g>
      <rect
        x={b.x}
        y={b.y}
        width={b.w}
        height={b.h}
        rx={b.kind === 'Shape' ? 8 : 3}
        fill={fill}
        fillOpacity={fillOpacity}
        stroke={stroke}
        strokeWidth={sw}
      />
      {b.selected &&
        [
          [b.x, b.y],
          [b.x + b.w, b.y],
          [b.x, b.y + b.h],
          [b.x + b.w, b.y + b.h],
        ].map(([hx, hy], i) => (
          <rect
            key={i}
            x={hx - 3}
            y={hy - 3}
            width={6}
            height={6}
            rx={1}
            fill="var(--surface-high)"
            stroke="var(--accent)"
            strokeWidth={1.4}
          />
        ))}
    </g>
  )
}

export function Canvas({ mode }: { mode: Mode }) {
  const hero = WIRE.find((b) => b.selected)!
  const ticksX = Array.from({ length: 880 / 40 + 1 }, (_, i) => i * 40)
  const ticksY = Array.from({ length: 560 / 40 + 1 }, (_, i) => i * 40)
  const showSpacing = mode === 'spacing' || mode === 'layout'

  return (
    <div className="relative h-full w-full overflow-hidden bg-paper">
      {/* faint corner coordinate origin label */}
      <span className="eyebrow absolute left-3 top-2 z-10 select-none">0,0</span>
      <svg
        viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full p-6"
        style={{ viewTransitionName: 'canvas' }}
      >
        <defs>
          <pattern id="dots" width={20} height={20} patternUnits="userSpaceOnUse">
            <circle cx={1} cy={1} r={0.8} fill="var(--grid)" />
          </pattern>
        </defs>

        {/* The captured sheet */}
        <rect x={0} y={0} width={880} height={560} fill="var(--surface-high)" rx={2} />
        <rect x={0} y={0} width={880} height={560} fill="url(#dots)" rx={2} />
        <rect
          x={0}
          y={0}
          width={880}
          height={560}
          fill="none"
          stroke="var(--line-2)"
          strokeWidth={1}
          rx={2}
        />

        {/* Rulers — the drafting registration signature */}
        <g className="font-mono" fontSize={8} fill="var(--ink-4)">
          {ticksX.map((t) => (
            <g key={`x${t}`}>
              <line x1={t} y1={-6} x2={t} y2={t % 80 === 0 ? -12 : -9} stroke="var(--tick)" strokeWidth={1} />
              {t % 160 === 0 && (
                <text x={t + 2} y={-15} textAnchor="start">
                  {t}
                </text>
              )}
            </g>
          ))}
          {ticksY.map((t) => (
            <g key={`y${t}`}>
              <line x1={-6} y1={t} x2={t % 80 === 0 ? -12 : -9} y2={t} stroke="var(--tick)" strokeWidth={1} />
              {t % 160 === 0 && t > 0 && (
                <text x={-15} y={t - 3} textAnchor="end">
                  {t}
                </text>
              )}
            </g>
          ))}
        </g>

        {/* Wireframe nodes */}
        {WIRE.map((b) => (
          <Box key={b.id} b={b} mode={mode} />
        ))}

        {/* Selected node — constraints made visible (ties to the Inspector) */}
        <DimX x1={hero.x} x2={hero.x + hero.w} y={hero.y + hero.h + 13} label={`${hero.w}`} />
        {/* the two side insets that the `width ≤ parent − 40` constraint encodes */}
        <DimX x1={0} x2={hero.x} y={hero.y + hero.h / 2} label="40" />
        <DimX x1={hero.x + hero.w} x2={880} y={hero.y + hero.h / 2} label="40" />
        {/* gap between the two CTA shapes */}
        {showSpacing && <DimX x1={436} x2={448} y={294} label="12" />}
      </svg>
    </div>
  )
}
