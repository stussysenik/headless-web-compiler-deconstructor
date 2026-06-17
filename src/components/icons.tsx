import type { SVGProps } from 'react'

/* Stroke icons, 16px grid, 1.5 weight — drawn to read as instrument glyphs. */
type I = SVGProps<SVGSVGElement>
const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** The Atom mark: a nucleus orbited — a structure held by relationships. */
export const AtomMark = (p: I) => (
  <svg {...base} viewBox="0 0 20 20" width={20} height={20} {...p}>
    <circle cx="10" cy="10" r="1.7" fill="currentColor" stroke="none" />
    <ellipse cx="10" cy="10" rx="8.2" ry="3.4" />
    <ellipse cx="10" cy="10" rx="8.2" ry="3.4" transform="rotate(60 10 10)" />
    <ellipse cx="10" cy="10" rx="8.2" ry="3.4" transform="rotate(120 10 10)" />
  </svg>
)

export const ChevronRight = (p: I) => (
  <svg {...base} {...p}>
    <path d="M6 4l4 4-4 4" />
  </svg>
)
export const ChevronDown = (p: I) => (
  <svg {...base} {...p}>
    <path d="M4 6l4 4 4-4" />
  </svg>
)

/* ---- Primitive-kind glyphs: each encodes how that node arranges children ---- */
export const KindRoot = (p: I) => (
  <svg {...base} {...p}>
    <path d="M2.5 5V2.5H5M11 2.5h2.5V5M13.5 11v2.5H11M5 13.5H2.5V11" />
  </svg>
)
export const KindFlex = (p: I) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="4.5" width="2.6" height="7" rx="0.6" />
    <rect x="6.7" y="4.5" width="2.6" height="7" rx="0.6" />
    <rect x="10.9" y="4.5" width="2.6" height="7" rx="0.6" />
  </svg>
)
export const KindGrid = (p: I) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="2.5" width="11" height="11" rx="1" />
    <path d="M8 2.5v11M2.5 8h11" />
  </svg>
)
export const KindStack = (p: I) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="3" width="11" height="2.4" rx="0.6" />
    <rect x="2.5" y="6.8" width="11" height="2.4" rx="0.6" />
    <rect x="2.5" y="10.6" width="11" height="2.4" rx="0.6" />
  </svg>
)
export const KindText = (p: I) => (
  <svg {...base} {...p}>
    <path d="M3.5 4.5h9M8 4.5v7M6 11.5h4" />
  </svg>
)
export const KindImage = (p: I) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="3" width="11" height="10" rx="1.2" />
    <circle cx="5.6" cy="6.1" r="1" />
    <path d="M3 11l3-2.6 2.4 2 2-1.6 2.6 2.2" />
  </svg>
)
export const KindShape = (p: I) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="10" height="10" rx="2.4" />
  </svg>
)

/* ---- Utility chrome icons ---- */
export const Search = (p: I) => (
  <svg {...base} {...p}>
    <circle cx="7.3" cy="7.3" r="4.3" />
    <path d="M10.6 10.6L14 14" />
  </svg>
)
export const Reload = (p: I) => (
  <svg {...base} {...p}>
    <path d="M13 4.5V7.5H10" />
    <path d="M12.6 7.2A5 5 0 1 0 13 9.5" />
  </svg>
)
export const Gear = (p: I) => (
  <svg {...base} {...p}>
    <circle cx="8" cy="8" r="2.1" />
    <path d="M8 1.6v1.7M8 12.7v1.7M14.4 8h-1.7M3.3 8H1.6M12.5 3.5l-1.2 1.2M4.7 11.3l-1.2 1.2M12.5 12.5l-1.2-1.2M4.7 4.7L3.5 3.5" />
  </svg>
)
export const Sun = (p: I) => (
  <svg {...base} {...p}>
    <circle cx="8" cy="8" r="3" />
    <path d="M8 1.5v1.6M8 12.9v1.6M14.5 8h-1.6M3.1 8H1.5M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1M12.6 12.6l-1.1-1.1M4.5 4.5L3.4 3.4" />
  </svg>
)
export const Moon = (p: I) => (
  <svg {...base} {...p}>
    <path d="M13 9.4A5.2 5.2 0 1 1 6.6 3a4.2 4.2 0 0 0 6.4 6.4z" />
  </svg>
)
export const Spec = (p: I) => (
  <svg {...base} {...p}>
    <rect x="3" y="2.5" width="10" height="11" rx="1.4" />
    <path d="M5.5 6h5M5.5 8.5h5M5.5 11h3" />
  </svg>
)
export const Lock = (p: I) => (
  <svg {...base} width={12} height={12} viewBox="0 0 16 16" {...p}>
    <rect x="3.5" y="7" width="9" height="6.5" rx="1.4" />
    <path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" />
  </svg>
)
export const Plus = (p: I) => (
  <svg {...base} {...p}>
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)
