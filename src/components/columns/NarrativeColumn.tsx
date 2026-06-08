import { scenario } from '../../data/mockScenario'
import Column from '../layout/Column'
import AuditNoteCard from '../shared/AuditNoteCard'
import ComplianceFlagCard from '../shared/ComplianceFlagCard'
import CounterfactualCard from '../shared/CounterfactualCard'
import EmptyState from '../shared/EmptyState'

interface Props {
  narrativeId: string
  isLast: boolean
}

export default function NarrativeColumn({ narrativeId, isLast }: Props) {
  const record = scenario.narratives[narrativeId]

  if (!record) {
    return (
      <Column title="NARRATIVE" subtitle="Record not found" width="lg" isLast={isLast}>
        <EmptyState message="Narrative not available" />
      </Column>
    )
  }

  return (
    <Column title="NARRATIVE" subtitle={record.title} width="lg" isLast={isLast}>
      <div className="p-5 space-y-7">
        <h2 className="text-zinc-100 text-base font-semibold leading-snug">{record.title}</h2>

        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5 mb-3">
            Causal Narrative
          </div>
          <p className="text-zinc-300 text-sm leading-relaxed">{record.causalNarrative}</p>
        </div>

        {record.engineerNote && (
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5 mb-3">
              Engineer Audit Note
            </div>
            <AuditNoteCard note={record.engineerNote} />
          </div>
        )}

        {record.complianceFlag && (
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5 mb-3">
              Compliance Flag
            </div>
            <ComplianceFlagCard flag={record.complianceFlag} />
          </div>
        )}

        {record.counterfactual && (
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5 mb-3">
              Counterfactual
            </div>
            <CounterfactualCard counterfactual={record.counterfactual} />
          </div>
        )}
      </div>
    </Column>
  )
}
