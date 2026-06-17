import { Tree, TreeItem, TreeItemContent, Collection, Button } from 'react-aria-components'
import { TREE, DEFAULT_EXPANDED, SELECTED_ID, type TreeNode } from '../data/specimen'
import { KindGlyph, Badge, PanelHeader } from '../components/ui'
import { ChevronRight, Search } from '../components/icons'
import { cn } from '../lib/cn'

function countNodes(n: TreeNode): number {
  return 1 + (n.children?.reduce((s, c) => s + countNodes(c), 0) ?? 0)
}

export function Outliner({
  selected,
  onSelect,
}: {
  selected: string
  onSelect: (id: string) => void
}) {
  return (
    <div className="flex h-full flex-col bg-surface">
      <PanelHeader title="Topology">
        <Badge tone="neutral">{countNodes(TREE)} nodes</Badge>
      </PanelHeader>

      {/* decorative filter affordance — sells the instrument, no logic yet */}
      <div className="px-2.5 pt-2.5">
        <div className="hbar focus-within:border-accent focus-within:shadow-focus h-7 gap-1.5 rounded-2 border border-line bg-surface-high px-2 transition-shadow">
          <Search className="h-3.5 w-3.5 text-ink-4" />
          <input
            placeholder="Filter primitives…"
            className="w-full bg-transparent text-[12px] text-ink outline-none placeholder:text-ink-4"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-1.5">
        <Tree
          aria-label="Topology outliner"
          selectionMode="single"
          disallowEmptySelection
          items={[TREE]}
          defaultExpandedKeys={DEFAULT_EXPANDED}
          selectedKeys={new Set([selected])}
          onSelectionChange={(keys) => {
            if (keys === 'all') return
            const id = [...keys][0]
            if (typeof id === 'string') onSelect(id)
          }}
          className="flex flex-col gap-px outline-none"
        >
          {function renderItem(node: TreeNode) {
            const hasChildItems = !!node.children?.length
            return (
              <TreeItem
                textValue={node.name}
                className={cn(
                  'group relative cursor-default select-none rounded-[5px] outline-none',
                  'data-[hovered]:bg-sunken',
                  'data-[selected]:bg-accent-soft',
                  'data-[focus-visible]:shadow-focus',
                )}
              >
                <TreeItemContent>
                  {({ level, isExpanded, isSelected }) => (
                    <div
                      className="hbar h-7 gap-1.5 pr-2"
                      style={{ paddingLeft: 6 + (level - 1) * 13 }}
                    >
                      {/* accent rail on the selected row */}
                      <span
                        className={cn(
                          'absolute left-0 top-1 bottom-1 w-[2px] rounded-full',
                          isSelected ? 'bg-accent' : 'bg-transparent',
                        )}
                      />
                      {hasChildItems ? (
                        <Button
                          slot="chevron"
                          className="focus-ring grid h-4 w-4 shrink-0 place-items-center rounded-[3px] text-ink-4 hover:text-ink-2"
                        >
                          <ChevronRight
                            className={cn(
                              'h-3.5 w-3.5 transition-transform duration-150',
                              isExpanded && 'rotate-90',
                            )}
                          />
                        </Button>
                      ) : (
                        <span className="h-4 w-4 shrink-0" />
                      )}
                      <KindGlyph kind={node.kind} className="h-3.5 w-3.5 shrink-0" />
                      <span
                        className={cn(
                          'truncate text-[12.5px]',
                          isSelected ? 'font-medium text-ink' : 'text-ink-2',
                        )}
                      >
                        {node.name}
                      </span>
                      <span className="ml-auto font-mono text-[10px] tabular-nums text-ink-4 opacity-0 transition-opacity group-data-[hovered]:opacity-100">
                        {node.id}
                      </span>
                    </div>
                  )}
                </TreeItemContent>
                {hasChildItems && (
                  <Collection items={node.children!}>{renderItem}</Collection>
                )}
              </TreeItem>
            )
          }}
        </Tree>
      </div>

      <div className="hbar h-8 shrink-0 justify-between border-t border-line px-3">
        <span className="readout text-ink-3">depth 4 · {countNodes(TREE)} nodes</span>
        <span className="eyebrow">contained_by</span>
      </div>
    </div>
  )
}

export { SELECTED_ID }
