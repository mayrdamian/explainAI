import type { StatusLevel } from '../types'
import { scenario } from './mockScenario'

export type TreeNodeKind = 'root' | 'event' | 'section' | 'variable'

export interface TreeNode {
  id: string
  kind: TreeNodeKind
  label: string
  sublabel?: string
  /** Severity used for coloring. Internal nodes roll up the worst of their descendants. */
  severity: StatusLevel
  /** Present on variable leaves — links into scenario.narratives. */
  narrativeId?: string
  /** True if a narrative record actually exists for this node. */
  hasNarrative?: boolean
  children: TreeNode[]
}

const RANK: Record<StatusLevel, number> = { ok: 0, info: 1, warning: 2, critical: 3 }
const BY_RANK: StatusLevel[] = ['ok', 'info', 'warning', 'critical']

/** Event severities are a narrower union; widen them to StatusLevel for coloring. */
function eventSeverity(s: 'info' | 'warning' | 'critical'): StatusLevel {
  return s
}

function worst(nodes: TreeNode[]): StatusLevel {
  return nodes.reduce<StatusLevel>(
    (acc, n) => (RANK[n.severity] > RANK[acc] ? n.severity : acc),
    'ok',
  )
}

/**
 * Flattens the cascading-column scenario into a single causal tree:
 *   Incident → Events → Variable sections → Variables (leaves, carry narrative).
 * Internal nodes inherit the worst severity beneath them so the critical
 * path is visible at a glance.
 */
export function buildIncidentTree(): TreeNode {
  const eventNodes: TreeNode[] = scenario.events.map((ev) => {
    const group = scenario.variableGroups[ev.id]

    const sectionNodes: TreeNode[] = group
      ? group.sections.map((sec) => {
          const variableNodes: TreeNode[] = sec.variables.map((v) => ({
            id: `${ev.id}/${v.id}`,
            kind: 'variable' as const,
            label: v.key,
            sublabel: v.unit ? `${v.value} ${v.unit}` : v.value,
            severity: v.status,
            narrativeId: v.narrativeId,
            hasNarrative: v.hasNarrative && Boolean(scenario.narratives[v.narrativeId]),
            children: [],
          }))

          return {
            id: `${ev.id}/${sec.id}`,
            kind: 'section' as const,
            label: sec.label,
            sublabel: `${variableNodes.length} variables`,
            severity: worst(variableNodes),
            children: variableNodes,
          }
        })
      : []

    const rolledUp = sectionNodes.length ? worst(sectionNodes) : eventSeverity(ev.severity)

    return {
      id: ev.id,
      kind: 'event' as const,
      label: ev.title,
      sublabel: `${ev.timestamp} · ${ev.subtitle}`,
      // Event keeps the more severe of its own flag and what's beneath it.
      severity: BY_RANK[Math.max(RANK[eventSeverity(ev.severity)], RANK[rolledUp])],
      children: sectionNodes,
    }
  })

  return {
    id: 'root',
    kind: 'root',
    label: scenario.label,
    sublabel: `${scenario.id} · ${scenario.timeRange}`,
    severity: worst(eventNodes),
    children: eventNodes,
  }
}

/** Ids of every node that has children — i.e. everything expandable. */
export function collectExpandableIds(node: TreeNode, acc: string[] = []): string[] {
  if (node.children.length > 0) {
    acc.push(node.id)
    node.children.forEach((c) => collectExpandableIds(c, acc))
  }
  return acc
}
