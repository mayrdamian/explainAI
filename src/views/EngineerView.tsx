import { useCallback, useEffect, useRef, useState } from 'react'
import WorkspaceContainer from '../components/layout/WorkspaceContainer'
import TimelineColumn from '../components/columns/TimelineColumn'
import VariablesColumn from '../components/columns/VariablesColumn'
import NarrativeColumn from '../components/columns/NarrativeColumn'
import type { ColumnState } from '../types'
import { scenario } from '../data/mockScenario'

export default function EngineerView() {
  const [columns, setColumns] = useState<ColumnState[]>([
    { kind: 'timeline', id: 'col-timeline', selectedEventId: null },
  ])

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      const last = containerRef.current.lastElementChild
      last?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' })
    }
  }, [columns.length])

  const handleEventSelect = useCallback((eventId: string) => {
    const event = scenario.events.find((e) => e.id === eventId)
    setColumns((prev) => {
      const timelineCol = prev[0] as Extract<ColumnState, { kind: 'timeline' }>
      if (timelineCol.selectedEventId === eventId) {
        return [{ ...timelineCol, selectedEventId: null }]
      }
      const next: ColumnState[] = [{ ...timelineCol, selectedEventId: eventId }]
      if (event?.hasDetail) {
        next.push({
          kind: 'variables',
          id: `col-vars-${eventId}`,
          eventId,
          selectedVarId: null,
        })
      }
      return next
    })
  }, [])

  const handleVariableSelect = useCallback((varId: string, narrativeId: string) => {
    setColumns((prev) => {
      if (prev.length < 2) return prev
      const varsCol = prev[1] as Extract<ColumnState, { kind: 'variables' }>
      if (varsCol.selectedVarId === varId) {
        return [prev[0], { ...varsCol, selectedVarId: null }]
      }
      return [
        prev[0],
        { ...varsCol, selectedVarId: varId },
        {
          kind: 'narrative',
          id: `col-narr-${varId}`,
          eventId: varsCol.eventId,
          variableId: varId,
          narrativeId,
        },
      ]
    })
  }, [])

  return (
    <WorkspaceContainer ref={containerRef}>
      {columns.map((col, idx) => {
        const isLast = idx === columns.length - 1
        if (col.kind === 'timeline') {
          return (
            <TimelineColumn
              key={col.id}
              selectedId={col.selectedEventId}
              onSelect={handleEventSelect}
              isLast={isLast}
            />
          )
        }
        if (col.kind === 'variables') {
          return (
            <VariablesColumn
              key={col.id}
              eventId={col.eventId}
              selectedId={col.selectedVarId}
              onSelect={handleVariableSelect}
              isLast={isLast}
            />
          )
        }
        if (col.kind === 'narrative') {
          return (
            <NarrativeColumn
              key={col.id}
              narrativeId={col.narrativeId}
              isLast={isLast}
            />
          )
        }
        return null
      })}
    </WorkspaceContainer>
  )
}
