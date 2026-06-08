import { scenario } from '../../data/mockScenario'
import Column from '../layout/Column'
import KeyValueRow from '../shared/KeyValueRow'
import EmptyState from '../shared/EmptyState'

interface Props {
  eventId: string
  selectedId: string | null
  onSelect: (varId: string, narrativeId: string) => void
  isLast: boolean
}

export default function VariablesColumn({ eventId, selectedId, onSelect, isLast }: Props) {
  const group = scenario.variableGroups[eventId]
  const event = scenario.events.find((e) => e.id === eventId)
  const subtitle = event ? `${event.timestamp} · ${event.title}` : eventId

  if (!group) {
    return (
      <Column title="VARIABLES" subtitle={subtitle} width="md" isLast={isLast}>
        <EmptyState
          message="No variables available"
          hint="This event has no detailed variable trace"
        />
      </Column>
    )
  }

  return (
    <Column title="VARIABLES" subtitle={subtitle} width="md" isLast={isLast}>
      <div className="py-2">
        {group.sections.map((section, sectionIdx) => (
          <div key={section.id} className={sectionIdx > 0 ? 'mt-5' : ''}>
            <div className="px-4 pt-3 pb-2">
              <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5">
                {section.label}
              </div>
            </div>
            <div className="divide-y divide-zinc-800/60">
              {section.variables.map((variable) => (
                <KeyValueRow
                  key={variable.id}
                  label={variable.key}
                  value={variable.value}
                  unit={variable.unit}
                  status={variable.status}
                  hasNarrative={variable.hasNarrative}
                  isSelected={selectedId === variable.id}
                  onClick={() => onSelect(variable.id, variable.narrativeId)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Column>
  )
}
