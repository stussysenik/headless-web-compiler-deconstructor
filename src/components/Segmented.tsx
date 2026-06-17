import { ToggleButtonGroup, ToggleButton, type Key } from 'react-aria-components'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

export interface SegOption {
  id: string
  label: ReactNode
  hint?: string
}

/** A segmented control over React-Aria's ToggleButtonGroup — keyboard + a11y for free. */
export function Segmented({
  options,
  value,
  onChange,
  size = 'md',
  'aria-label': ariaLabel,
}: {
  options: SegOption[]
  value: string
  onChange: (v: string) => void
  size?: 'sm' | 'md'
  'aria-label': string
}) {
  const h = size === 'sm' ? 'h-7' : 'h-8'
  const text = size === 'sm' ? 'text-[11.5px]' : 'text-[12.5px]'
  return (
    <ToggleButtonGroup
      aria-label={ariaLabel}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={new Set([value])}
      onSelectionChange={(keys: Set<Key>) => {
        const next = [...keys][0]
        if (typeof next === 'string') onChange(next)
      }}
      className={cn('inline-flex items-center gap-0.5 rounded-2 border border-line bg-sunken p-0.5', h)}
    >
      {options.map((o) => (
        <ToggleButton
          key={o.id}
          id={o.id}
          aria-label={o.hint}
          className={cn(
            'focus-ring inline-flex h-full items-center gap-1.5 rounded-[5px] border border-transparent px-2.5 font-medium',
            text,
            'text-ink-3 transition-colors duration-100',
            'hover:text-ink data-[hovered]:bg-surface-high/60',
            'data-[selected]:border-line data-[selected]:bg-surface-high data-[selected]:text-ink data-[selected]:shadow-e1',
          )}
        >
          {o.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  )
}
