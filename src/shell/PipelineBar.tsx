import { Button } from '../components/Button'
import { Segmented } from '../components/Segmented'
import { StatusDot, Badge } from '../components/ui'
import { AtomMark, Reload, Lock, Sun, Moon, Spec } from '../components/icons'
import type { Mode } from './Canvas'
import { cn } from '../lib/cn'

const STAGES = [
  { id: 'capture', label: 'Capture', state: 'done' },
  { id: 'normalize', label: 'Normalize', state: 'done' },
  { id: 'compile', label: 'Compile', state: 'live' },
  { id: 'tokenize', label: 'Tokenize', state: 'pending' },
] as const

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: 'xray', label: 'X-ray', hint: 'Skeleton only — strip all presentation' },
  { id: 'color', label: 'Color', hint: 'Re-apply token fills' },
  { id: 'layout', label: 'Layout', hint: 'Layout boxes only' },
  { id: 'spacing', label: 'Spacing', hint: 'Gaps & padding' },
  { id: 'type', label: 'Type', hint: 'Text primitives' },
]

function Pipeline() {
  return (
    <div className="hbar h-7 gap-0.5 rounded-2 border border-line bg-surface-high px-1 shadow-e1">
      {STAGES.map((s, i) => (
        <div key={s.id} className="hbar gap-0.5">
          <div
            className={cn(
              'hbar h-5 gap-1.5 rounded-[5px] px-1.5',
              s.state === 'live' && 'bg-accent-soft',
            )}
          >
            <StatusDot
              tone={s.state === 'done' ? 'ok' : s.state === 'live' ? 'live' : 'idle'}
              pulse={s.state === 'live'}
            />
            <span
              className={cn(
                'text-[11.5px] font-medium',
                s.state === 'done' && 'text-ink-2',
                s.state === 'live' && 'text-accent-ink',
                s.state === 'pending' && 'text-ink-4',
              )}
            >
              {s.label}
            </span>
          </div>
          {i < STAGES.length - 1 && <span className="h-px w-2.5 bg-line-2" />}
        </div>
      ))}
    </div>
  )
}

export function PipelineBar({
  mode,
  onMode,
  theme,
  onTheme,
  onStyleguide,
}: {
  mode: Mode
  onMode: (m: Mode) => void
  theme: 'light' | 'dark'
  onTheme: () => void
  onStyleguide: () => void
}) {
  return (
    <header className="hbar h-13 shrink-0 justify-between gap-4 border-b border-line bg-surface px-3">
      {/* brand + specimen */}
      <div className="hbar min-w-0 gap-3">
        <div className="hbar gap-2 pr-1">
          <span className="grid h-7 w-7 place-items-center rounded-2 bg-ink text-paper">
            <AtomMark className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-[15px] font-bold tracking-tight text-ink">Atom</span>
          <Badge tone="neutral" className="ml-0.5">
            v0
          </Badge>
        </div>

        <span className="h-5 w-px bg-line-2" />

        {/* the specimen URL — "the thing under the microscope" */}
        <div className="hbar focus-within:border-accent focus-within:shadow-focus h-8 min-w-0 gap-2 rounded-2 border border-line bg-surface-high pl-2.5 pr-1 transition-shadow">
          <Lock className="shrink-0 text-ok" />
          <span className="truncate font-mono text-[12.5px] text-ink-2">
            stripe.com
          </span>
          <span className="readout ml-1 shrink-0 text-ink-4">142 nodes</span>
          <Button intent="ghost" size="sm" icon aria-label="Re-ingest specimen" className="ml-1">
            <Reload className="h-4 w-4" />
          </Button>
        </div>

        {/* live pipeline — shown on wide instruments */}
        <div className="hidden 2xl:flex">
          <Pipeline />
        </div>
      </div>

      {/* mode toggles — projection swaps (View Transitions on change) */}
      <div className="hbar gap-2">
        <Segmented
          aria-label="Projection mode"
          size="sm"
          value={mode}
          onChange={(v) => onMode(v as Mode)}
          options={MODES.map((m) => ({ id: m.id, label: m.label, hint: m.hint }))}
        />
      </div>

      {/* session + chrome controls */}
      <div className="hbar gap-2">
        <Button intent="ghost" size="sm" onPress={onStyleguide}>
          <Spec className="h-4 w-4" />
          Styleguide
        </Button>
        <span className="h-5 w-px bg-line-2" />
        <Button
          intent="ghost"
          size="sm"
          icon
          aria-label="Toggle color theme"
          onPress={onTheme}
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
        {/* presence — multiplayer is the Convex layer, shown as identity here */}
        <div className="hbar -space-x-1.5 pl-0.5">
          {['#4351f0', '#1f9d62', '#b7791f'].map((c, i) => (
            <span
              key={i}
              className="grid h-6 w-6 place-items-center rounded-full border-2 border-surface font-mono text-[10px] font-medium text-white"
              style={{ background: c }}
            >
              {['M', 'A', 'K'][i]}
            </span>
          ))}
        </div>
      </div>
    </header>
  )
}
