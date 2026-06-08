import { X } from 'lucide-react'
import { scenario } from '../../data/mockScenario'
import AuditNoteCard from '../shared/AuditNoteCard'
import ComplianceFlagCard from '../shared/ComplianceFlagCard'
import CounterfactualCard from '../shared/CounterfactualCard'
import EmptyState from '../shared/EmptyState'

interface Props {
  narrativeId: string | null
  onClose: () => void
}

export default function TreeDetailPanel({ narrativeId, onClose }: Props) {
  const record = narrativeId ? scenario.narratives[narrativeId] : null

  return (
    <aside className="w-[26rem] flex-shrink-0 h-full bg-zinc-900 border-l border-zinc-800 flex flex-col">
      <div className="flex-shrink-0 h-10 flex items-center justify-between px-4 border-b border-zinc-800">
        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Node Detail
        </span>
        <button
          onClick={onClose}
          className="text-zinc-500 hover:text-zinc-200 transition-colors"
          aria-label="Close detail panel"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {!record ? (
          <EmptyState message="Select a variable node to inspect its causal narrative." />
        ) : (
          <div className="p-5 space-y-7">
            <h2 className="text-zinc-100 text-base font-semibold leading-snug">
              {record.title}
            </h2>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 border-b border-zinc-700 pb-1.5 mb-3">
                Causal Narrative
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {record.causalNarrative}
              </p>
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
        )}
      </div>
    </aside>
  )
}
