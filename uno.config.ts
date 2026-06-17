import {
  defineConfig,
  presetWind3,
  presetAttributify,
  transformerVariantGroup,
  transformerDirectives,
} from 'unocss'

/**
 * Chrome styling owner: UnoCSS (attributify) + the wind3 vocabulary.
 * Color/elevation/type utilities resolve to the CSS custom properties defined
 * in src/styles/theme.css — so the token layer stays the single source of truth
 * and a dark theme is a var swap, not a re-style.
 */
export default defineConfig({
  presets: [
    presetAttributify(),
    presetWind3({ preflight: false }), // we ship our own reset in base.css
  ],
  transformers: [transformerVariantGroup(), transformerDirectives()],
  theme: {
    colors: {
      paper: 'var(--paper)',
      surface: { DEFAULT: 'var(--surface)', high: 'var(--surface-high)' },
      sunken: 'var(--sunken)',
      ink: {
        DEFAULT: 'var(--ink)',
        2: 'var(--ink-2)',
        3: 'var(--ink-3)',
        4: 'var(--ink-4)',
      },
      line: {
        DEFAULT: 'var(--line)',
        2: 'var(--line-2)',
        3: 'var(--line-3)',
      },
      accent: {
        DEFAULT: 'var(--accent)',
        press: 'var(--accent-press)',
        ink: 'var(--accent-ink)',
        soft: 'var(--accent-soft)',
        line: 'var(--accent-line)',
      },
      ok: { DEFAULT: 'var(--ok)', soft: 'var(--ok-soft)' },
      warn: { DEFAULT: 'var(--warn)', soft: 'var(--warn-soft)' },
      danger: { DEFAULT: 'var(--danger)', soft: 'var(--danger-soft)' },
      grid: 'var(--grid)',
      tick: 'var(--tick)',
      xray: { DEFAULT: 'var(--xray)', fill: 'var(--xray-fill)' },
    },
    fontFamily: {
      display: 'var(--font-display)',
      sans: 'var(--font-ui)',
      mono: 'var(--font-mono)',
    },
    borderRadius: {
      1: '4px',
      2: '6px',
      3: '9px',
      4: '13px',
    },
    boxShadow: {
      e1: 'var(--e-1)',
      e2: 'var(--e-2)',
      e3: 'var(--e-3)',
      focus: 'var(--focus)',
    },
  },
  shortcuts: [
    // Named atom combos (the UnoCSS `shortcuts` job in the stack table).
    ['panel', 'bg-surface border border-line rounded-3 shadow-e1'],
    ['well', 'bg-sunken border border-line rounded-2'],
    ['eyebrow', 'font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-ink-4'],
    ['readout', 'font-mono text-[11px] leading-none tracking-tight text-ink-2 tabular-nums'],
    ['hbar', 'flex items-center'],
    // Accessible focus ring, applied on React-Aria data-focus-visible.
    ['focus-ring', 'outline-none data-[focus-visible]:border-accent data-[focus-visible]:shadow-focus'],
  ],
  safelist: [
    // kind glyph accents referenced dynamically in the Outliner
    'text-accent',
    'text-ok',
    'text-warn',
    'text-danger',
  ],
})
