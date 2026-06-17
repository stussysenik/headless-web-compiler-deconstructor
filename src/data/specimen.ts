import type { Kind } from '../components/ui'

/** A small slice of a deconstructed graph — enough to make the chrome real.
 *  Shapes mirror PRIMITIVE-SPEC.md loosely; this is fixture data for the theme. */

export interface TreeNode {
  id: string
  name: string
  kind: Kind
  children?: TreeNode[]
}

export const TREE: TreeNode = {
  id: 'n0',
  name: 'Root',
  kind: 'Root',
  children: [
    {
      id: 'n1',
      name: 'header',
      kind: 'Flex',
      children: [
        { id: 'n1a', name: 'logo', kind: 'Image' },
        {
          id: 'n1b',
          name: 'nav',
          kind: 'Flex',
          children: [
            { id: 'n1b1', name: 'Products', kind: 'Text' },
            { id: 'n1b2', name: 'Pricing', kind: 'Text' },
            { id: 'n1b3', name: 'Docs', kind: 'Text' },
          ],
        },
      ],
    },
    {
      id: 'n2',
      name: 'hero',
      kind: 'Flex',
      children: [
        { id: 'n2a', name: 'headline', kind: 'Text' },
        { id: 'n2b', name: 'subhead', kind: 'Text' },
        {
          id: 'n2c',
          name: 'cta-row',
          kind: 'Flex',
          children: [
            { id: 'n2c1', name: 'primary', kind: 'Shape' },
            { id: 'n2c2', name: 'secondary', kind: 'Shape' },
          ],
        },
      ],
    },
    {
      id: 'n3',
      name: 'features',
      kind: 'Grid',
      children: [
        { id: 'n3a', name: 'card', kind: 'Stack' },
        { id: 'n3b', name: 'card', kind: 'Stack' },
        { id: 'n3c', name: 'card', kind: 'Stack' },
      ],
    },
    { id: 'n4', name: 'footer', kind: 'Stack' },
  ],
}

export const DEFAULT_EXPANDED = ['n0', 'n1', 'n1b', 'n2', 'n2c', 'n3']
export const SELECTED_ID = 'n2'

/** Wireframe boxes for the canvas (in an 880×560 design space). */
export interface WireBox {
  id: string
  x: number
  y: number
  w: number
  h: number
  kind: Kind
  selected?: boolean
  /** text leaf → render baseline lines instead of a hollow rect */
  lines?: { y: number; w: number }[]
}

export const WIRE: WireBox[] = [
  // header
  { id: 'n1', x: 40, y: 28, w: 800, h: 56, kind: 'Flex' },
  { id: 'n1a', x: 60, y: 44, w: 96, h: 24, kind: 'Image' },
  { id: 'n1b1', x: 560, y: 50, w: 64, h: 12, kind: 'Text', lines: [{ y: 56, w: 64 }] },
  { id: 'n1b2', x: 644, y: 50, w: 52, h: 12, kind: 'Text', lines: [{ y: 56, w: 52 }] },
  { id: 'n1b3', x: 716, y: 50, w: 44, h: 12, kind: 'Text', lines: [{ y: 56, w: 44 }] },
  // hero (selected)
  { id: 'n2', x: 40, y: 110, w: 800, h: 244, kind: 'Flex', selected: true },
  {
    id: 'n2a',
    x: 200,
    y: 150,
    w: 480,
    h: 56,
    kind: 'Text',
    lines: [
      { y: 168, w: 480 },
      { y: 192, w: 360 },
    ],
  },
  { id: 'n2b', x: 260, y: 224, w: 360, h: 12, kind: 'Text', lines: [{ y: 230, w: 360 }] },
  { id: 'n2c1', x: 320, y: 274, w: 116, h: 40, kind: 'Shape' },
  { id: 'n2c2', x: 448, y: 274, w: 116, h: 40, kind: 'Shape' },
  // features grid
  { id: 'n3a', x: 40, y: 380, w: 252, h: 150, kind: 'Stack' },
  { id: 'n3b', x: 314, y: 380, w: 252, h: 150, kind: 'Stack' },
  { id: 'n3c', x: 588, y: 380, w: 252, h: 150, kind: 'Stack' },
]
