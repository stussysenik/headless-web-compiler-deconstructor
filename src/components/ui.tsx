import type { ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import {
  KindRoot,
  KindFlex,
  KindGrid,
  KindStack,
  KindText,
  KindImage,
  KindShape,
} from './icons'

/* ---------------------------------------------------------------- Readout
   The signature: a monospace measurement, value first-class, unit demoted.
   Used for every gap / px / ms / count in the chrome. */
export function Readout({
  label,
  value,
  unit,
  tone = 'default',
  className,
}: {
  label?: string
  value: ReactNode
  unit?: string
  tone?: 'default' | 'accent' | 'muted'
  className?: string
}) {
  return (
    <span className={cn('inline-flex items-baseline gap-1', className)}>
      {label && <span className="eyebrow not-italic">{label}</span>}
      <span
        className={cn(
          'font-mono text-[12px] leading-none tabular-nums tracking-tight',
          tone === 'accent' && 'text-accent-ink',
          tone === 'muted' && 'text-ink-3',
          tone === 'default' && 'text-ink',
        )}
      >
        {value}
        {unit && <span className="text-ink-4 ml-0.5 text-[10px]">{unit}</span>}
      </span>
    </span>
  )
}

/* ---------------------------------------------------------------- Badge */
const badge = cva(
  'inline-flex items-center gap-1 rounded-1 border font-mono text-[10.5px] font-medium leading-none tracking-tight px-1.5 h-5',
  {
    variants: {
      tone: {
        neutral: 'bg-sunken border-line text-ink-2',
        accent: 'bg-accent-soft border-accent-line text-accent-ink',
        ok: 'bg-ok-soft border-ok/30 text-ok',
        warn: 'bg-warn-soft border-warn/30 text-warn',
        danger: 'bg-danger-soft border-danger/30 text-danger',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)
export function Badge({
  children,
  className,
  ...v
}: { children: ReactNode; className?: string } & VariantProps<typeof badge>) {
  return <span className={cn(badge(v), className)}>{children}</span>
}

/* ---------------------------------------------------------------- StatusDot */
export function StatusDot({
  tone = 'idle',
  pulse = false,
}: {
  tone?: 'idle' | 'live' | 'ok' | 'warn'
  pulse?: boolean
}) {
  const color =
    tone === 'live'
      ? 'bg-accent'
      : tone === 'ok'
        ? 'bg-ok'
        : tone === 'warn'
          ? 'bg-warn'
          : 'bg-ink-4'
  return (
    <span className="relative inline-flex h-2 w-2">
      {pulse && (
        <span className={cn('absolute inset-0 rounded-full animate-ping opacity-60', color)} />
      )}
      <span className={cn('relative h-2 w-2 rounded-full', color)} />
    </span>
  )
}

/* ---------------------------------------------------------------- Kind glyph + badge */
export type Kind = 'Root' | 'Flex' | 'Grid' | 'Stack' | 'Text' | 'Image' | 'Shape'

const KIND_GLYPH: Record<Kind, (p: { className?: string }) => ReactNode> = {
  Root: KindRoot,
  Flex: KindFlex,
  Grid: KindGrid,
  Stack: KindStack,
  Text: KindText,
  Image: KindImage,
  Shape: KindShape,
}

/** Hue-coded so structure is legible at a glance in the Outliner. */
export const KIND_TONE: Record<Kind, string> = {
  Root: 'text-ink-3',
  Flex: 'text-accent',
  Grid: 'text-accent',
  Stack: 'text-ink-2',
  Text: 'text-ok',
  Image: 'text-warn',
  Shape: 'text-ink-3',
}

export function KindGlyph({ kind, className }: { kind: Kind; className?: string }) {
  const G = KIND_GLYPH[kind]
  return <G className={cn(KIND_TONE[kind], className)} />
}

export function KindBadge({ kind }: { kind: Kind }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-1 border border-line bg-surface-high h-6 pl-1.5 pr-2 shadow-e1">
      <KindGlyph kind={kind} className="h-3.5 w-3.5" />
      <span className="font-display text-[11.5px] font-medium text-ink">{kind}</span>
    </span>
  )
}

/* ---------------------------------------------------------------- Panel + section header */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-col bg-surface', className)}>{children}</div>
}

export function PanelHeader({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <div className="hbar h-9 shrink-0 justify-between border-b border-line px-3">
      <span className="eyebrow">{title}</span>
      <div className="hbar gap-0.5">{children}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- Field row (inspector) */
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[64px_1fr] items-center gap-2">
      <span className="text-[11px] text-ink-3">{label}</span>
      <div className="hbar min-w-0 gap-1">{children}</div>
    </div>
  )
}
