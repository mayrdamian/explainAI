import { forwardRef } from 'react'
import type { Finding, FindingSeverity } from '../../types'

interface Props {
  finding: Finding
  index: number
  isActive: boolean
}

const containerClasses: Record<FindingSeverity, string> = {
  'critical-violation': 'bg-red-950/30 border-red-800/60 border-l-4 border-l-red-500',
  warning: 'bg-amber-950/20 border-amber-800/50 border-l-4 border-l-amber-500',
  informational: 'bg-zinc-900 border-zinc-700 border-l-4 border-l-blue-500',
}

const badgeClasses: Record<FindingSeverity, string> = {
  'critical-violation': 'bg-red-900/70 text-red-200 border border-red-600',
  warning: 'bg-amber-900/70 text-amber-200 border border-amber-600',
  informational: 'bg-blue-900/70 text-blue-200 border border-blue-600',
}

const badgeLabels: Record<FindingSeverity, string> = {
  'critical-violation': 'CRITICAL VIOLATION',
  warning: 'WARNING',
  informational: 'INFORMATIONAL',
}

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5">
    {children}
  </div>
)

const FindingCard = forwardRef<HTMLDivElement, Props>(({ finding, index, isActive }, ref) => {
  return (
    <div
      ref={ref}
      className={`border rounded-lg overflow-hidden transition-all duration-200 ${containerClasses[finding.severity]} ${
        isActive ? 'ring-1 ring-zinc-400/30' : ''
      }`}
    >
      {/* Card header */}
      <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-zinc-700/50">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-sm text-zinc-500 flex-shrink-0">
            {finding.id}
          </span>
          <h3 className="text-zinc-100 font-semibold text-sm leading-snug">
            {finding.title}
          </h3>
        </div>
        <span
          className={`font-mono text-[10px] px-2 py-1 rounded flex-shrink-0 whitespace-nowrap ${badgeClasses[finding.severity]}`}
        >
          {badgeLabels[finding.severity]}
        </span>
      </div>

      {/* Card body */}
      <div className="px-5 py-4 space-y-4">
        <div>
          <SectionLabel>What Happened</SectionLabel>
          <p className="text-zinc-200 text-sm leading-relaxed">{finding.whatHappened}</p>
        </div>

        {finding.regulation && (
          <div>
            <SectionLabel>Regulation</SectionLabel>
            <div className="font-mono text-xs text-zinc-300 bg-zinc-900/70 border border-zinc-700 rounded px-3 py-2 inline-block">
              {finding.regulation}
            </div>
          </div>
        )}

        <div className="border-t border-zinc-700/50 pt-4">
          <SectionLabel>Recommendation</SectionLabel>
          <p className="text-zinc-100 text-sm leading-relaxed">{finding.recommendation}</p>
        </div>
      </div>
    </div>
  )
})

FindingCard.displayName = 'FindingCard'

export default FindingCard
