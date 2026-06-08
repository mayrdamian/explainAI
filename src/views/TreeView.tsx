import { useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import type { StatusLevel } from '../types'
import {
  buildIncidentTree,
  collectExpandableIds,
  type TreeNode,
} from '../data/treeModel'
import TreeDetailPanel from '../components/tree/TreeDetailPanel'

// ── Layout geometry ──────────────────────────────────────────────────────────
const NODE_W = 224
const NODE_H = 56
const ROW = 80 // vertical slot height per leaf
const COL = NODE_W + 96 // horizontal distance between depth levels
const PAD = 32

interface Positioned {
  node: TreeNode
  x: number
  y: number
}
interface Edge {
  x1: number
  y1: number
  x2: number
  y2: number
  severity: StatusLevel
}

/**
 * Tidy-tree layout: leaves are stacked top-to-bottom, parents are centered on
 * their visible children. Only expanded subtrees are laid out, so collapsing a
 * node reflows everything to its left.
 */
function computeLayout(root: TreeNode, expanded: Set<string>) {
  const positioned: Positioned[] = []
  let leaf = 0
  let maxX = 0

  function visit(node: TreeNode, depth: number): number {
    const x = depth * COL
    maxX = Math.max(maxX, x)
    const kids = expanded.has(node.id) ? node.children : []
    let y: number
    if (kids.length === 0) {
      y = leaf * ROW
      leaf += 1
    } else {
      const ys = kids.map((k) => visit(k, depth + 1))
      y = (ys[0] + ys[ys.length - 1]) / 2
    }
    positioned.push({ node, x, y })
    return y
  }
  visit(root, 0)

  const posById = new Map(positioned.map((p) => [p.node.id, p]))
  const edges: Edge[] = []
  positioned.forEach((p) => {
    if (!expanded.has(p.node.id)) return
    p.node.children.forEach((c) => {
      const cp = posById.get(c.id)
      if (!cp) return
      edges.push({
        x1: p.x + NODE_W,
        y1: p.y + NODE_H / 2,
        x2: cp.x,
        y2: cp.y + NODE_H / 2,
        severity: c.severity,
      })
    })
  })

  return {
    positioned,
    edges,
    width: maxX + NODE_W,
    height: Math.max(leaf, 1) * ROW,
  }
}

// ── Severity styling ─────────────────────────────────────────────────────────
const NODE_STYLE: Record<StatusLevel, { border: string; bg: string; dot: string }> = {
  critical: { border: 'border-red-600/70', bg: 'bg-red-950/40', dot: 'bg-red-500' },
  warning: { border: 'border-amber-600/60', bg: 'bg-amber-950/30', dot: 'bg-amber-400' },
  info: { border: 'border-blue-600/50', bg: 'bg-blue-950/30', dot: 'bg-blue-400' },
  ok: { border: 'border-zinc-700', bg: 'bg-zinc-800/70', dot: 'bg-green-500' },
}
const EDGE_STROKE: Record<StatusLevel, string> = {
  critical: '#ef4444',
  warning: '#f59e0b',
  info: '#60a5fa',
  ok: '#3f3f46',
}

const KIND_LABEL: Record<TreeNode['kind'], string> = {
  root: 'INCIDENT',
  event: 'EVENT',
  section: 'GROUP',
  variable: 'VARIABLE',
}

export default function TreeView() {
  const root = useMemo(() => buildIncidentTree(), [])
  const allExpandable = useMemo(() => collectExpandableIds(root), [root])

  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(allExpandable),
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [narrativeId, setNarrativeId] = useState<string | null>(null)

  const layout = useMemo(() => computeLayout(root, expanded), [root, expanded])

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const handleNodeClick = (node: TreeNode) => {
    if (node.children.length > 0) {
      toggle(node.id)
      return
    }
    // Leaf variable → open its narrative
    if (node.hasNarrative && node.narrativeId) {
      setSelectedId(node.id)
      setNarrativeId(node.narrativeId)
    }
  }

  return (
    <div className="flex h-full overflow-hidden">
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="flex-shrink-0 h-9 flex items-center gap-3 px-4 border-b border-zinc-800 bg-zinc-900/60">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Causal Tree
          </span>
          <div className="h-4 w-px bg-zinc-800" />
          <button
            onClick={() => setExpanded(new Set(allExpandable))}
            className="flex items-center gap-1 font-mono text-[10px] text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <Maximize2 size={11} /> Expand all
          </button>
          <button
            onClick={() => setExpanded(new Set())}
            className="flex items-center gap-1 font-mono text-[10px] text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <Minimize2 size={11} /> Collapse all
          </button>
          <div className="flex-1" />
          {/* Legend */}
          <div className="flex items-center gap-3">
            {(['critical', 'warning', 'info', 'ok'] as StatusLevel[]).map((s) => (
              <span key={s} className="flex items-center gap-1">
                <span className={`w-2 h-2 rounded-full ${NODE_STYLE[s].dot}`} />
                <span className="font-mono text-[9px] uppercase tracking-wide text-zinc-500">
                  {s}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 overflow-auto bg-zinc-950 min-h-0">
          <div
            className="relative"
            style={{
              width: layout.width + PAD * 2,
              height: layout.height + PAD * 2,
            }}
          >
            {/* Connectors */}
            <svg
              className="absolute top-0 left-0 pointer-events-none"
              width={layout.width + PAD * 2}
              height={layout.height + PAD * 2}
            >
              <g transform={`translate(${PAD}, ${PAD})`}>
                {layout.edges.map((e, i) => {
                  const midX = (e.x1 + e.x2) / 2
                  return (
                    <path
                      key={i}
                      d={`M ${e.x1} ${e.y1} C ${midX} ${e.y1}, ${midX} ${e.y2}, ${e.x2} ${e.y2}`}
                      fill="none"
                      stroke={EDGE_STROKE[e.severity]}
                      strokeWidth={e.severity === 'critical' ? 2 : 1.25}
                      strokeOpacity={e.severity === 'ok' ? 0.5 : 0.85}
                    />
                  )
                })}
              </g>
            </svg>

            {/* Nodes */}
            {layout.positioned.map(({ node, x, y }) => {
              const style = NODE_STYLE[node.severity]
              const hasChildren = node.children.length > 0
              const isOpen = expanded.has(node.id)
              const isSelected = selectedId === node.id
              const clickable = hasChildren || (node.hasNarrative && !!node.narrativeId)
              return (
                <div
                  key={node.id}
                  className={`absolute rounded-md border ${style.border} ${style.bg} px-3 py-2 flex flex-col justify-center transition-all duration-150 ${
                    clickable ? 'cursor-pointer hover:brightness-125' : 'cursor-default'
                  } ${isSelected ? 'ring-2 ring-cyan-400' : ''}`}
                  style={{
                    left: x + PAD,
                    top: y + PAD,
                    width: NODE_W,
                    height: NODE_H,
                  }}
                  onClick={() => handleNodeClick(node)}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${style.dot}`}
                    />
                    <span
                      className={`truncate text-zinc-100 text-[13px] leading-tight ${
                        node.kind === 'variable' ? 'font-mono' : 'font-medium'
                      }`}
                    >
                      {node.label}
                    </span>
                    {hasChildren && (
                      <span className="ml-auto flex items-center gap-0.5 text-zinc-500 flex-shrink-0">
                        <span className="font-mono text-[9px]">
                          {node.children.length}
                        </span>
                        {isOpen ? (
                          <ChevronDown size={12} />
                        ) : (
                          <ChevronRight size={12} />
                        )}
                      </span>
                    )}
                  </div>
                  {node.sublabel && (
                    <span className="truncate font-mono text-[10px] text-zinc-500 leading-tight mt-0.5">
                      {node.sublabel}
                    </span>
                  )}
                  <span className="absolute -top-1.5 left-2 font-mono text-[8px] uppercase tracking-widest text-zinc-600 bg-zinc-950 px-1 rounded">
                    {KIND_LABEL[node.kind]}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Hint */}
        <div className="flex-shrink-0 h-7 flex items-center px-4 border-t border-zinc-800 bg-zinc-900/60">
          <span className="font-mono text-[10px] text-zinc-600">
            Click a branch to expand/collapse · click a leaf variable to read its
            causal narrative
          </span>
        </div>
      </div>

      {/* Detail drawer (only when a variable is selected) */}
      {narrativeId && (
        <TreeDetailPanel
          narrativeId={narrativeId}
          onClose={() => {
            setNarrativeId(null)
            setSelectedId(null)
          }}
        />
      )}
    </div>
  )
}
