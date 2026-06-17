import { Button } from '../components/Button'
import {
  Badge,
  StatusDot,
  Readout,
  KindBadge,
  KindGlyph,
  type Kind,
} from '../components/ui'
import { Segmented } from '../components/Segmented'
import { AtomMark, ChevronRight, Sun, Moon, Reload, Plus } from '../components/icons'
import { useState } from 'react'

/* mirror of theme.css (light) for display purposes */
const GROUPS: { title: string; tokens: { name: string; v: string; ink?: boolean }[] }[] = [
  {
    title: 'Surface',
    tokens: [
      { name: 'paper', v: '#F4F6F8' },
      { name: 'surface', v: '#FBFCFD' },
      { name: 'surface-high', v: '#FFFFFF' },
      { name: 'sunken', v: '#EDEFF3' },
    ],
  },
  {
    title: 'Ink',
    tokens: [
      { name: 'ink', v: '#0F1419', ink: true },
      { name: 'ink-2', v: '#3A4150', ink: true },
      { name: 'ink-3', v: '#69707E', ink: true },
      { name: 'ink-4', v: '#9AA1AE', ink: true },
    ],
  },
  {
    title: 'Line',
    tokens: [
      { name: 'line', v: '#E3E7EC' },
      { name: 'line-2', v: '#D2D8E0' },
      { name: 'line-3', v: '#C0C7D1' },
    ],
  },
  {
    title: 'Accent · indigo',
    tokens: [
      { name: 'accent', v: '#4351F0', ink: true },
      { name: 'accent-press', v: '#3340D6', ink: true },
      { name: 'accent-soft', v: '#EBECFE' },
      { name: 'accent-line', v: '#C7CCFB' },
    ],
  },
  {
    title: 'Functional',
    tokens: [
      { name: 'ok', v: '#1F9D62', ink: true },
      { name: 'warn', v: '#B7791F', ink: true },
      { name: 'danger', v: '#D93A3F', ink: true },
    ],
  },
]

const SPACE = [4, 8, 12, 16, 24, 32, 48, 64]
const RADII = [
  { name: 'r-1', v: 4 },
  { name: 'r-2', v: 6 },
  { name: 'r-3', v: 9 },
  { name: 'r-4', v: 13 },
]
const ELEV = ['shadow-e1', 'shadow-e2', 'shadow-e3']
const KINDS: Kind[] = ['Root', 'Flex', 'Grid', 'Stack', 'Text', 'Image', 'Shape']

function Section({
  n,
  title,
  desc,
  children,
}: {
  n: string
  title: string
  desc: string
  children: React.ReactNode
}) {
  return (
    <section className="grid grid-cols-1 gap-5 border-t border-line py-9 md:grid-cols-[200px_1fr]">
      <div className="flex flex-col gap-1.5">
        <span className="eyebrow">{n}</span>
        <h2 className="font-display text-[17px] font-medium tracking-tight text-ink">{title}</h2>
        <p className="max-w-[180px] text-[12.5px] leading-relaxed text-ink-3">{desc}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

function Swatch({ name, v, ink }: { name: string; v: string; ink?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-14 w-full rounded-2 border border-line-2 shadow-e1"
        style={{ background: v }}
      >
        {ink && <span className="block h-full w-full" />}
      </div>
      <div className="flex flex-col">
        <span className="font-mono text-[11px] text-ink">{name}</span>
        <span className="font-mono text-[10px] uppercase text-ink-4">{v}</span>
      </div>
    </div>
  )
}

export function Styleguide({
  theme,
  onTheme,
  onBack,
}: {
  theme: 'light' | 'dark'
  onTheme: () => void
  onBack: () => void
}) {
  const [seg, setSeg] = useState('center')
  return (
    <div className="h-full overflow-auto bg-paper">
      {/* top bar */}
      <header className="hbar sticky top-0 z-10 h-13 justify-between border-b border-line bg-surface/90 px-4 backdrop-blur">
        <div className="hbar gap-2.5">
          <button
            onClick={onBack}
            className="hbar focus-ring gap-1.5 rounded-2 px-1.5 py-1 text-[12.5px] text-ink-2 hover:bg-sunken"
          >
            <ChevronRight className="h-4 w-4 rotate-180 text-ink-4" />
            Editor
          </button>
          <span className="h-5 w-px bg-line-2" />
          <span className="grid h-7 w-7 place-items-center rounded-2 bg-ink text-paper">
            <AtomMark className="h-[18px] w-[18px]" />
          </span>
          <span className="font-display text-[14px] font-bold tracking-tight text-ink">
            Atom — Light
          </span>
          <Badge tone="neutral">design layer</Badge>
        </div>
        <Button intent="ghost" size="sm" icon aria-label="Toggle theme" onPress={onTheme}>
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
      </header>

      <div className="mx-auto w-full max-w-[920px] px-6">
        {/* masthead */}
        <div className="flex flex-col gap-4 py-12">
          <span className="eyebrow">Calibration sheet · v0</span>
          <h1 className="max-w-[640px] font-display text-[40px] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            The chrome is a precision instrument.
          </h1>
          <p className="max-w-[560px] text-[15px] leading-relaxed text-ink-2">
            One token layer — UnoCSS theme over CSS custom properties — drives every surface,
            line, and readout. Measurement is the material: indigo spent once, everything else
            held quiet.
          </p>
          <div className="hbar gap-2 pt-1">
            <Button intent="primary" size="lg" onPress={onBack}>
              Open the editor
            </Button>
            <Button intent="neutral" size="lg">
              <Reload className="h-4 w-4" />
              Re-ingest
            </Button>
          </div>
        </div>

        {/* COLOR */}
        <Section n="01 · color" title="Token palette" desc="Cool paper, slate ink, one electric accent.">
          <div className="flex flex-col gap-6">
            {GROUPS.map((g) => (
              <div key={g.title} className="flex flex-col gap-2">
                <span className="eyebrow">{g.title}</span>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {g.tokens.map((t) => (
                    <Swatch key={t.name} {...t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* TYPE */}
        <Section
          n="02 · type"
          title="Three voices"
          desc="Grotesk display, Inter UI, mono for every number."
        >
          <div className="flex flex-col divide-y divide-line">
            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-display text-[34px] font-bold tracking-[-0.02em] text-ink">
                Deconstruct the web
              </span>
              <span className="readout shrink-0 text-ink-4">Space Grotesk · 700</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="text-[15px] leading-relaxed text-ink-2">
                Manipulate the constraints, not the pixels.
              </span>
              <span className="readout shrink-0 text-ink-4">Inter · 400</span>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-4">
              <span className="font-mono text-[14px] tabular-nums text-ink">
                width ≤ parent − 40 · 2.8ms
              </span>
              <span className="readout shrink-0 text-ink-4">JetBrains Mono · 500</span>
            </div>
          </div>
        </Section>

        {/* SPACING — the ruler-tick signature */}
        <Section
          n="03 · space"
          title="Measured scale"
          desc="The same registration ticks that frame the canvas."
        >
          <div className="flex flex-col gap-2.5">
            {SPACE.map((v) => (
              <div key={v} className="hbar gap-3">
                <span className="readout w-8 shrink-0 text-right text-ink-3">{v}</span>
                <div className="relative h-7 flex-1">
                  <div className="absolute left-0 top-0 h-full w-px bg-tick" />
                  <div
                    className="absolute left-0 top-1/2 h-2.5 -translate-y-1/2 rounded-r-[3px] border-y border-r border-accent-line bg-accent-soft"
                    style={{ width: v * 3 }}
                  />
                  <span className="absolute h-full w-px bg-tick" style={{ left: v * 3 }} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* RADIUS + ELEVATION */}
        <Section n="04 · form" title="Radius & elevation" desc="Soft corners, low-spread instrument shadows.">
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-4 gap-3">
              {RADII.map((r) => (
                <div key={r.name} className="flex flex-col items-center gap-2">
                  <div
                    className="h-16 w-full border border-line-2 bg-surface-high"
                    style={{ borderRadius: r.v }}
                  />
                  <Readout label={r.name} value={r.v} unit="px" tone="muted" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {ELEV.map((e, i) => (
                <div key={e} className="flex flex-col items-center gap-2">
                  <div className={`h-16 w-full rounded-3 border border-line bg-surface-high ${e}`} />
                  <span className="readout text-ink-4">e{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* COMPONENTS */}
        <Section n="05 · parts" title="Components" desc="React Aria primitives, CVA variants, cn merges.">
          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-2.5">
              <span className="eyebrow">Buttons</span>
              <div className="hbar flex-wrap gap-2">
                <Button intent="primary">Primary</Button>
                <Button intent="neutral">Neutral</Button>
                <Button intent="ghost">Ghost</Button>
                <Button intent="quiet">Quiet</Button>
                <Button intent="primary" icon aria-label="Add">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="hbar flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="eyebrow">Badges & status</span>
              <div className="hbar flex-wrap gap-2">
                <Badge tone="neutral">neutral</Badge>
                <Badge tone="accent">accent</Badge>
                <Badge tone="ok">ok</Badge>
                <Badge tone="warn">warn</Badge>
                <Badge tone="danger">danger</Badge>
                <span className="hbar gap-1.5">
                  <StatusDot tone="live" pulse />
                  <span className="readout text-accent-ink">compiling</span>
                </span>
                <span className="hbar gap-1.5">
                  <StatusDot tone="ok" />
                  <span className="readout text-ink-3">solved</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="eyebrow">Segmented control</span>
              <Segmented
                aria-label="demo"
                value={seg}
                onChange={setSeg}
                options={[
                  { id: 'start', label: 'Start' },
                  { id: 'center', label: 'Center' },
                  { id: 'end', label: 'End' },
                  { id: 'stretch', label: 'Stretch' },
                ]}
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <span className="eyebrow">Primitive kinds</span>
              <div className="hbar flex-wrap gap-3 rounded-3 border border-line bg-surface p-3">
                {KINDS.map((k) => (
                  <span key={k} className="hbar gap-1.5">
                    <KindGlyph kind={k} className="h-4 w-4" />
                    <span className="text-[12px] text-ink-2">{k}</span>
                  </span>
                ))}
              </div>
              <div className="hbar gap-2">
                <KindBadge kind="Flex" />
                <KindBadge kind="Grid" />
                <KindBadge kind="Text" />
              </div>
            </div>
          </div>
        </Section>

        <footer className="hbar justify-between border-t border-line py-8">
          <span className="readout text-ink-4">atom · light · v0</span>
          <span className="readout text-ink-4">UnoCSS + CVA + cn · React Aria</span>
        </footer>
      </div>
    </div>
  )
}
