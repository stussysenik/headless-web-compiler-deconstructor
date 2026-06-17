import { StatusDot } from '../components/ui'
import type { Mode } from './Canvas'

function Stat({ children }: { children: React.ReactNode }) {
  return <span className="readout whitespace-nowrap text-ink-3">{children}</span>
}
const Sep = () => <span className="h-3 w-px bg-line-2" />

export function StatusBar({ mode }: { mode: Mode }) {
  return (
    <footer className="hbar h-7 shrink-0 justify-between gap-3 border-t border-line bg-surface px-3">
      <div className="hbar gap-3 overflow-hidden">
        <span className="hbar gap-1.5">
          <StatusDot tone="live" pulse />
          <span className="readout text-accent-ink">compiling</span>
        </span>
        <Sep />
        <Stat>142 nodes</Stat>
        <Sep />
        <Stat>depth 4</Stat>
        <Sep />
        <Stat>gap 24px</Stat>
        <Sep />
        <Stat>pad 16px</Stat>
        <Sep />
        <span className="readout whitespace-nowrap text-ok">solved 2.8ms</span>
      </div>
      <div className="hbar gap-3">
        <Stat>{mode}</Stat>
        <Sep />
        <Stat>Taffy + Cassowary · wasm</Stat>
        <Sep />
        <Stat>100%</Stat>
      </div>
    </footer>
  )
}
