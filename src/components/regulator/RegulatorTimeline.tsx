import { scenario } from '../../data/mockScenario'
import { regulatorData } from '../../data/regulatorData'

const severityRing: Record<string, string> = {
  info: 'border-blue-500 text-blue-300',
  warning: 'border-amber-500 text-amber-300',
  critical: 'border-red-500 text-red-300',
}

const severityBg: Record<string, string> = {
  info: 'bg-blue-500/10',
  warning: 'bg-amber-500/10',
  critical: 'bg-red-500/10',
}

const severityLabel: Record<string, string> = {
  info: 'Routine',
  warning: 'Anomaly',
  critical: 'Critical',
}

const plainDescriptions: Record<string, string> = {
  'evt-001':
    'The vehicle\'s sensors detected a cyclist approximately 12 metres ahead on the right side of the road. The navigation system began evaluating possible paths.',
  'evt-002':
    'The vehicle decided to overtake the cyclist. It steered 15° to the left and increased speed, crossing the continuous white centerline. A downshift prepared the engine for acceleration.',
  'evt-003':
    'The vehicle detected it could not safely complete the maneuver and immediately aborted. It steered back into its lane and applied emergency braking at −0.8g.',
}

export default function RegulatorTimeline() {
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Detailed Event Sequence
        </div>
        <div className="flex-1 h-px bg-zinc-700" />
        <span className="font-mono text-[10px] text-zinc-600">
          {scenario.events.length} events · {scenario.timeRange}
        </span>
      </div>

      <div className="relative">
        {/* Vertical connector */}
        <div className="absolute left-[22px] top-8 bottom-8 w-px bg-zinc-700" />

        <div className="space-y-1">
          {scenario.events.map((event, idx) => {
            const hasFinding = regulatorData.findings.some(
              (f) => f.relatedEventId === event.id,
            )

            return (
              <div key={event.id} className="relative flex items-start gap-4">
                {/* Step circle */}
                <div
                  className={`relative z-10 flex-shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold ${severityRing[event.severity]} ${severityBg[event.severity]}`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pb-6 pt-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-mono text-xs text-cyan-400 tabular-nums">
                      {event.timestamp}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${severityRing[event.severity]} ${severityBg[event.severity]}`}
                    >
                      {severityLabel[event.severity]}
                    </span>
                    {hasFinding && (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-red-900/40 text-red-300 border border-red-700">
                        CONTRIBUTING FACTOR
                      </span>
                    )}
                  </div>

                  <h4 className="text-zinc-100 text-sm font-semibold mb-1">{event.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {plainDescriptions[event.id] ?? event.subtitle}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
