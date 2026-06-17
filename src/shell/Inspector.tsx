import { useState } from 'react'
import {
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Slider,
  SliderTrack,
  SliderThumb,
  SliderOutput,
} from 'react-aria-components'
import { KindBadge, Badge, Readout, Field, PanelHeader } from '../components/ui'
import { Segmented } from '../components/Segmented'
import { Button } from '../components/Button'
import { Lock, Plus } from '../components/icons'
import { cn } from '../lib/cn'

/* ---- token fixtures ---- */
const COLOR_TOKENS = [
  { name: 'brand/primary', hex: '#635BFF', uses: 14 },
  { name: 'ink/body', hex: '#0A2540', uses: 38 },
  { name: 'surface/base', hex: '#FFFFFF', uses: 9 },
  { name: 'accent/lime', hex: '#A3E635', uses: 3 },
]
const TYPE_TOKENS = [
  { name: 'heading/xl', spec: 'Söhne · 56/60 · 600' },
  { name: 'body/base', spec: 'Söhne · 16/26 · 400' },
]

/* ---- constraint fixtures (mirror PRIMITIVE-SPEC) ---- */
const CONSTRAINTS = [
  { lhs: 'self.centerX', op: '==', rhs: 'parent.centerX', s: 'required' },
  { lhs: 'self.width', op: '≤', rhs: 'parent.width − 40', s: 'strong' },
  { lhs: 'self.top', op: '==', rhs: 'header.bottom + 24', s: 'medium' },
] as const

const S_TONE = { required: 'danger', strong: 'accent', medium: 'neutral', weak: 'neutral' } as const

function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="hbar h-7 justify-between">
      <span className="eyebrow">{children}</span>
      {action}
    </div>
  )
}

function GapSlider() {
  const [v, setV] = useState(24)
  return (
    <Slider
      aria-label="Gap"
      value={v}
      minValue={0}
      maxValue={64}
      onChange={(n) => setV(n as number)}
      className="flex w-full items-center gap-2"
    >
      <SliderTrack className="relative h-7 flex-1">
        {({ state }) => (
          <>
            <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-sunken" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent"
              style={{ width: `${state.getThumbPercent(0) * 100}%` }}
            />
            <SliderThumb className="focus-ring top-1/2 h-3.5 w-3.5 rounded-full border-2 border-accent bg-surface-high shadow-e1 transition-transform data-[dragging]:scale-110" />
          </>
        )}
      </SliderTrack>
      <SliderOutput className="readout w-10 shrink-0 text-right text-ink">
        {({ state }) => `${state.getThumbValue(0)}px`}
      </SliderOutput>
    </Slider>
  )
}

function LayoutTab() {
  const [dir, setDir] = useState('column')
  const [justify, setJustify] = useState('center')
  return (
    <div className="flex flex-col gap-4 p-3">
      {/* node header */}
      <div className="hbar justify-between">
        <div className="hbar gap-2">
          <KindBadge kind="Flex" />
          <span className="readout text-ink-3">#n2 · hero</span>
        </div>
        <Button intent="ghost" size="sm" icon aria-label="Lock node">
          <Lock />
        </Button>
      </div>

      {/* geometry — captured ground truth */}
      <div>
        <SectionTitle>Geometry · captured</SectionTitle>
        <div className="well grid grid-cols-2 gap-x-4 gap-y-2 p-2.5">
          <Readout label="X" value="40" unit="px" tone="muted" />
          <Readout label="Y" value="110" unit="px" tone="muted" />
          <Readout label="W" value="800" unit="px" />
          <Readout label="H" value="244" unit="px" />
        </div>
      </div>

      {/* layout model — the editable skeleton */}
      <div className="flex flex-col gap-2.5">
        <SectionTitle>Layout · Flex</SectionTitle>
        <Field label="Direction">
          <Segmented
            aria-label="Direction"
            size="sm"
            value={dir}
            onChange={setDir}
            options={[
              { id: 'row', label: 'Row' },
              { id: 'column', label: 'Column' },
            ]}
          />
        </Field>
        <Field label="Justify">
          <Segmented
            aria-label="Justify"
            size="sm"
            value={justify}
            onChange={setJustify}
            options={[
              { id: 'start', label: 'Start' },
              { id: 'center', label: 'Center' },
              { id: 'end', label: 'End' },
            ]}
          />
        </Field>
        <Field label="Gap">
          <GapSlider />
        </Field>
        <Field label="Padding">
          <div className="hbar gap-1.5">
            <Readout value="16" unit="px" />
            <span className="text-ink-4">·</span>
            <span className="text-[11px] text-ink-4">all edges</span>
          </div>
        </Field>
      </div>

      {/* constraints — edits target these, never raw geometry */}
      <div className="flex flex-col gap-1.5">
        <SectionTitle
          action={
            <Button intent="quiet" size="sm" icon aria-label="Add constraint">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          }
        >
          Constraints · Cassowary
        </SectionTitle>
        <div className="flex flex-col gap-1">
          {CONSTRAINTS.map((c, i) => (
            <div
              key={i}
              className="hbar group justify-between gap-2 rounded-2 border border-line bg-surface-high px-2 py-1.5 hover:border-line-3"
            >
              <div className="hbar min-w-0 gap-1.5 font-mono text-[11px] tabular-nums">
                <span className="truncate text-ink-2">{c.lhs}</span>
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-sunken text-[11px] text-accent-ink">
                  {c.op}
                </span>
                <span className="truncate text-ink">{c.rhs}</span>
              </div>
              <Badge tone={S_TONE[c.s]}>{c.s}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TokensTab() {
  return (
    <div className="flex flex-col gap-4 p-3">
      <div>
        <SectionTitle>Color · {COLOR_TOKENS.length}</SectionTitle>
        <div className="flex flex-col gap-1">
          {COLOR_TOKENS.map((t) => (
            <button
              key={t.name}
              className="hbar group justify-between gap-2 rounded-2 border border-transparent px-1.5 py-1.5 text-left hover:border-line hover:bg-surface-high"
            >
              <div className="hbar min-w-0 gap-2">
                <span
                  className="h-6 w-6 shrink-0 rounded-[5px] border border-line-2 shadow-e1"
                  style={{ background: t.hex }}
                />
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-mono text-[11.5px] text-ink">{t.name}</span>
                  <span className="font-mono text-[10px] uppercase text-ink-4">{t.hex}</span>
                </div>
              </div>
              <span className="readout text-ink-4">{t.uses}×</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Type · {TYPE_TOKENS.length}</SectionTitle>
        <div className="flex flex-col gap-1">
          {TYPE_TOKENS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col gap-0.5 rounded-2 border border-line bg-surface-high px-2.5 py-2"
            >
              <span className="font-mono text-[11.5px] text-ink">{t.name}</span>
              <span className="text-[11px] text-ink-3">{t.spec}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="well hbar gap-2 p-2.5">
        <span className="text-[11px] leading-snug text-ink-3">
          Swap a token to re-skin every node that references it — no graph edit.
        </span>
      </div>
    </div>
  )
}

const tabCls = (sel: boolean) =>
  cn(
    'focus-ring relative h-8 cursor-default px-3 text-[12.5px] font-medium outline-none transition-colors',
    sel ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
  )

export function Inspector() {
  return (
    <div className="flex h-full flex-col bg-surface">
      <PanelHeader title="Inspector" />
      <Tabs className="flex min-h-0 flex-1 flex-col">
        <TabList aria-label="Inspector sections" className="hbar relative shrink-0 gap-1 border-b border-line px-2">
          <Tab id="layout" className={({ isSelected }) => tabCls(isSelected)}>
            {({ isSelected }) => (
              <>
                Layout
                {isSelected && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent" />}
              </>
            )}
          </Tab>
          <Tab id="tokens" className={({ isSelected }) => tabCls(isSelected)}>
            {({ isSelected }) => (
              <>
                Tokens
                {isSelected && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent" />}
              </>
            )}
          </Tab>
        </TabList>
        <div className="min-h-0 flex-1 overflow-auto">
          <TabPanel id="layout" className="outline-none">
            <LayoutTab />
          </TabPanel>
          <TabPanel id="tokens" className="outline-none">
            <TokensTab />
          </TabPanel>
        </div>
      </Tabs>
    </div>
  )
}
