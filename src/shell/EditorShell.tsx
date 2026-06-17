import { useState } from 'react'
import { PipelineBar } from './PipelineBar'
import { Outliner } from './Outliner'
import { Canvas, type Mode } from './Canvas'
import { Inspector } from './Inspector'
import { StatusBar } from './StatusBar'
import { SELECTED_ID } from '../data/specimen'

export function EditorShell({
  theme,
  onTheme,
  onStyleguide,
}: {
  theme: 'light' | 'dark'
  onTheme: () => void
  onStyleguide: () => void
}) {
  const [mode, setMode] = useState<Mode>('xray')
  const [selected, setSelected] = useState(SELECTED_ID)

  // Projection swaps animate via the View Transitions API (native-first).
  const changeMode = (m: Mode) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void
    }
    if (doc.startViewTransition) doc.startViewTransition(() => setMode(m))
    else setMode(m)
  }

  return (
    <div className="grid h-full grid-rows-[auto_1fr_auto] overflow-hidden">
      <PipelineBar
        mode={mode}
        onMode={changeMode}
        theme={theme}
        onTheme={onTheme}
        onStyleguide={onStyleguide}
      />
      <div className="grid min-h-0 grid-cols-[260px_1fr_330px]">
        <aside className="min-h-0 border-r border-line">
          <Outliner selected={selected} onSelect={setSelected} />
        </aside>
        <main className="relative min-h-0">
          <Canvas mode={mode} />
        </main>
        <aside className="min-h-0 border-l border-line">
          <Inspector />
        </aside>
      </div>
      <StatusBar mode={mode} />
    </div>
  )
}
