import { ChevronRight } from 'lucide-react'
import { scenario } from '../../data/mockScenario'
import type { Severity } from '../../types'
import Column from '../layout/Column'
import SeverityBadge from '../shared/SeverityBadge'
import Timestamp from '../shared/Timestamp'

interface Props {
  selectedId: string | null
  onSelect: (id: string) => void
  isLast: boolean
}

const severityBorderClasses: Record<Severity, string> = {
  info: 'border-l-4 border-blue-500',
  warning: 'border-l-4 border-amber-500',
  critical: 'border-l-4 border-red-500',
}

const categoryLabel: Record<string, string> = {
  perception: 'PERCEPT',
  planning: 'PLAN',
  control: 'CTRL',
  abort: 'ABORT',
}

const categoryColor: Record<string, string> = {
  perception: 'text-blue-400',
  planning: 'text-purple-400',
  control: 'text-cyan-400',
  abort: 'text-red-400',
}

export default function TimelineColumn({ selectedId, onSelect, isLast }: Props) {
  return (
    <Column
      title="TIMELINE"
      subtitle={`${scenario.events.length} events · ${scenario.timeRange}`}
      width="sm"
      isLast={isLast}
    >
      <div className="p-3 space-y-2">
        {scenario.events.map((event) => {
          const isSelected = selectedId === event.id
          return (
            <button
              key={event.id}
              onClick={() => onSelect(event.id)}
              className={[
                'w-full text-left px-4 py-4 flex items-start gap-3 rounded-r-md',
                'transition-all duration-100 active:scale-[0.99]',
                isSelected
                  ? 'bg-blue-900/30 border-l-2 border-blue-400'
                  : `${severityBorderClasses[event.severity]} bg-zinc-800/20 hover:bg-zinc-800/60`,
              ].join(' ')}
            >
              <div className="flex-1 min-w-0">
                <Timestamp value={event.timestamp} />
                <div className="mt-0.5">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wide ${categoryColor[event.category]}`}
                  >
                    {categoryLabel[event.category]}
                  </span>
                </div>
                <div className="text-zinc-100 text-sm font-medium mt-0.5 leading-snug">
                  {event.title}
                </div>
                <div className="text-zinc-400 text-xs truncate mt-0.5">{event.subtitle}</div>
              </div>
              <div className="flex flex-col items-end gap-1.5 mt-0.5 flex-shrink-0">
                <SeverityBadge severity={event.severity} />
                {event.hasDetail && (
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />
                )}
              </div>
            </button>
          )
        })}
      </div>
    </Column>
  )
}
