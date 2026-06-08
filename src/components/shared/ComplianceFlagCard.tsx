import type { ComplianceFlag, ComplianceSeverity, StatusLevel } from '../../types'
import SeverityBar from './SeverityBar'

interface Props {
  flag: ComplianceFlag
}

const severityMap: Record<ComplianceSeverity, StatusLevel> = {
  pass: 'ok',
  warning: 'warning',
  violation: 'critical',
}

const badgeClasses: Record<ComplianceSeverity, string> = {
  pass: 'bg-green-900/60 text-green-300 border border-green-700',
  warning: 'bg-amber-900/60 text-amber-300 border border-amber-600',
  violation: 'bg-red-900/60 text-red-300 border border-red-600',
}

const badgeLabels: Record<ComplianceSeverity, string> = {
  pass: 'PASS',
  warning: 'WARNING',
  violation: 'VIOLATION',
}

export default function ComplianceFlagCard({ flag }: Props) {
  return (
    <SeverityBar severity={severityMap[flag.severity]}>
      <div className="bg-zinc-800/40 rounded-r p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Regulatory Flag
          </span>
          <span
            className={`font-mono text-[10px] px-1.5 py-0.5 rounded flex-shrink-0 ${badgeClasses[flag.severity]}`}
          >
            {badgeLabels[flag.severity]}
          </span>
        </div>
        <div className="font-mono text-[10px] text-zinc-400 bg-zinc-900/70 rounded px-2 py-1 tracking-wide">
          {flag.regulation}
        </div>
        <p className="text-zinc-100 text-sm leading-relaxed">{flag.body}</p>
      </div>
    </SeverityBar>
  )
}
