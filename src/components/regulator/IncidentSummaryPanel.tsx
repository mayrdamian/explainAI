import type { Finding } from '../../types'
import { scenario } from '../../data/mockScenario'

interface Props {
  findings: Finding[]
  activeFindingId: string | null
  onFindingClick: (id: string) => void
  onEventClick: (id: string) => void
  activeEventId: string | null
}

const findingSeverityDot: Record<string, string> = {
  'critical-violation': 'bg-red-500',
  warning: 'bg-amber-500',
  informational: 'bg-blue-500',
}

const findingSeverityBadge: Record<string, string> = {
  'critical-violation': 'bg-red-900/60 text-red-300 border border-red-600',
  warning: 'bg-amber-900/60 text-amber-300 border border-amber-600',
  informational: 'bg-blue-900/60 text-blue-300 border border-blue-600',
}

const findingSeverityLabel: Record<string, string> = {
  'critical-violation': 'CRIT',
  warning: 'WARN',
  informational: 'INFO',
}

const eventDot: Record<string, string> = {
  info: 'border-blue-500 bg-blue-500/20',
  warning: 'border-amber-500 bg-amber-500/20',
  critical: 'border-red-500 bg-red-500/20',
}

const criticalCount = (findings: Finding[]) => findings.filter((f) => f.severity === 'critical-violation').length
const warningCount = (findings: Finding[]) => findings.filter((f) => f.severity === 'warning').length

export default function IncidentSummaryPanel({
  findings,
  activeFindingId,
  onFindingClick,
  onEventClick,
  activeEventId,
}: Props) {
  const crits = criticalCount(findings)
  const warns = warningCount(findings)
  const isClean = crits === 0 && warns === 0

  return (
    <aside className="w-64 flex-shrink-0 h-full flex flex-col bg-zinc-900 border-r border-zinc-700 overflow-y-auto">
      {/* Verdict banner */}
      <div
        className={`flex-shrink-0 px-4 py-3 ${
          crits > 0
            ? 'bg-red-950/70 border-b border-red-800'
            : warns > 0
            ? 'bg-amber-950/70 border-b border-amber-800'
            : 'bg-green-950/70 border-b border-green-800'
        }`}
      >
        <div
          className={`font-mono text-[10px] uppercase tracking-widest mb-1 ${
            crits > 0 ? 'text-red-400' : warns > 0 ? 'text-amber-400' : 'text-green-400'
          }`}
        >
          Incident Verdict
        </div>
        <div
          className={`font-semibold text-sm ${
            crits > 0 ? 'text-red-200' : warns > 0 ? 'text-amber-200' : 'text-green-200'
          }`}
        >
          {isClean
            ? 'No Violations Found'
            : crits > 0
            ? `${crits} Critical Violation${crits > 1 ? 's' : ''} Detected`
            : `${warns} Warning${warns > 1 ? 's' : ''}`}
        </div>
        {!isClean && (
          <div className="flex items-center gap-2 mt-2">
            {crits > 0 && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-red-900/80 text-red-300 border border-red-700">
                {crits} VIOLATION{crits > 1 ? 'S' : ''}
              </span>
            )}
            {warns > 0 && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-900/80 text-amber-300 border border-amber-700">
                {warns} WARNING{warns > 1 ? 'S' : ''}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="px-4 py-3 border-b border-zinc-800 space-y-1.5">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
          Incident Details
        </div>
        <MetaRow label="Reference" value={scenario.id} mono />
        <MetaRow label="Timeframe" value={scenario.timeRange} mono />
        <MetaRow label="Duration" value="4.9 seconds" />
        <MetaRow label="Events" value={`${scenario.events.length} recorded`} />
        <MetaRow label="Findings" value={`${findings.length} total`} />
      </div>

      {/* Mini timeline */}
      <div className="px-4 py-3 border-b border-zinc-800">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
          Incident Timeline
        </div>
        <div className="relative">
          {/* connector line */}
          <div className="absolute left-[9px] top-3 bottom-3 w-px bg-zinc-700" />
          <div className="space-y-0">
            {scenario.events.map((event, i) => (
              <button
                key={event.id}
                onClick={() => onEventClick(event.id)}
                className={`relative w-full flex items-start gap-3 py-2 text-left group transition-colors duration-100 rounded px-1 ${
                  activeEventId === event.id ? 'bg-zinc-800/60' : 'hover:bg-zinc-800/30'
                }`}
              >
                <div
                  className={`relative z-10 w-4.5 h-4.5 flex-shrink-0 mt-0.5 rounded-full border-2 ${eventDot[event.severity]}`}
                  style={{ width: '18px', height: '18px' }}
                />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-cyan-400 tabular-nums">
                    {event.timestamp}
                  </div>
                  <div className="text-zinc-300 text-xs leading-snug mt-0.5">
                    {event.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Findings index */}
      <div className="px-4 py-3 flex-1">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
          Findings Index
        </div>
        <div className="space-y-1">
          {findings.map((f) => (
            <button
              key={f.id}
              onClick={() => onFindingClick(f.id)}
              className={`w-full text-left flex items-start gap-2 px-2 py-2 rounded transition-colors duration-100 ${
                activeFindingId === f.id
                  ? 'bg-zinc-700/60'
                  : 'hover:bg-zinc-800/60'
              }`}
            >
              <div
                className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${findingSeverityDot[f.severity]}`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-mono text-[10px] text-zinc-500">{f.id}</span>
                  <span
                    className={`font-mono text-[9px] px-1 py-px rounded ${findingSeverityBadge[f.severity]}`}
                  >
                    {findingSeverityLabel[f.severity]}
                  </span>
                </div>
                <div className="text-zinc-300 text-xs leading-snug">{f.title}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

function MetaRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-zinc-500 text-xs flex-shrink-0">{label}</span>
      <span className={`text-zinc-300 text-xs truncate ${mono ? 'font-mono' : ''}`}>{value}</span>
    </div>
  )
}
