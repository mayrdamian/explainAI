import { useRef, useState } from 'react'
import { regulatorData } from '../data/regulatorData'
import IncidentSummaryPanel from '../components/regulator/IncidentSummaryPanel'
import IncidentNarrativeCard from '../components/regulator/IncidentNarrativeCard'
import FindingCard from '../components/regulator/FindingCard'
import RegulatorTimeline from '../components/regulator/RegulatorTimeline'

export default function RegulatorView() {
  const [activeFindingId, setActiveFindingId] = useState<string | null>(null)
  const [activeEventId, setActiveEventId] = useState<string | null>(null)

  const findingRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const timelineRef = useRef<HTMLDivElement>(null)

  const handleFindingClick = (id: string) => {
    setActiveFindingId(id)
    const el = findingRefs.current[id]
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleEventClick = (id: string) => {
    setActiveEventId(id)
    timelineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="flex h-full overflow-hidden">
      <IncidentSummaryPanel
        findings={regulatorData.findings}
        activeFindingId={activeFindingId}
        onFindingClick={handleFindingClick}
        onEventClick={handleEventClick}
        activeEventId={activeEventId}
      />

      {/* Main scrollable content */}
      <main className="flex-1 overflow-y-auto bg-zinc-950 min-h-0">
        <div className="max-w-3xl mx-auto px-6 py-6 space-y-5">

          {/* Narrative */}
          <IncidentNarrativeCard narrative={regulatorData.incidentNarrative} />

          {/* Findings */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Findings
              </span>
              <div className="flex-1 h-px bg-zinc-800" />
              <span className="font-mono text-[10px] text-zinc-600">
                {regulatorData.findings.length} total
              </span>
            </div>
            <div className="space-y-4">
              {regulatorData.findings.map((finding, i) => (
                <FindingCard
                  key={finding.id}
                  ref={(el) => { findingRefs.current[finding.id] = el }}
                  finding={finding}
                  index={i}
                  isActive={activeFindingId === finding.id}
                />
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div ref={timelineRef}>
            <RegulatorTimeline />
          </div>

          {/* Footer spacer */}
          <div className="h-8" />
        </div>
      </main>
    </div>
  )
}
