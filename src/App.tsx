import { useState } from 'react'
import EngineerView from './views/EngineerView'
import RegulatorView from './views/RegulatorView'
import TreeView from './views/TreeView'
import type { ViewMode } from './types'
import { scenario } from './data/mockScenario'
import { regulatorData } from './data/regulatorData'

const violationCount = regulatorData.findings.filter(
  (f) => f.severity === 'critical-violation',
).length

const flagWarningCount = regulatorData.findings.filter(
  (f) => f.severity === 'warning',
).length

export default function App() {
  const [view, setView] = useState<ViewMode>('engineer')

  return (
    <div className="flex flex-col h-screen bg-zinc-950 overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 h-10 flex items-center justify-between px-4 bg-zinc-900 border-b border-zinc-800">
        {/* Left: branding */}
        <span className="font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
          ExplainAI Sidecar
        </span>

        {/* Center: scenario pill */}
        <span className="font-mono text-xs text-cyan-400 bg-zinc-800 rounded px-2 py-0.5 border border-zinc-700">
          {scenario.id}&nbsp;·&nbsp;{scenario.label}&nbsp;·&nbsp;{scenario.timeRange}
        </span>

        {/* Right: status + view toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] text-zinc-500">
              {scenario.events.length} events
            </span>
            {violationCount > 0 && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-red-900/60 text-red-300 border border-red-600">
                {violationCount} VIOLATION{violationCount > 1 ? 'S' : ''}
              </span>
            )}
            {flagWarningCount > 0 && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-900/60 text-amber-300 border border-amber-600">
                {flagWarningCount} WARNING{flagWarningCount > 1 ? 'S' : ''}
              </span>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center bg-zinc-800 border border-zinc-700 rounded p-0.5 gap-0.5">
            <button
              onClick={() => setView('engineer')}
              className={`font-mono text-[10px] px-2.5 py-1 rounded transition-all duration-100 ${
                view === 'engineer'
                  ? 'bg-zinc-600 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              ENGINEER
            </button>
            <button
              onClick={() => setView('regulator')}
              className={`font-mono text-[10px] px-2.5 py-1 rounded transition-all duration-100 ${
                view === 'regulator'
                  ? 'bg-zinc-600 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              REGULATOR
            </button>
            <button
              onClick={() => setView('tree')}
              className={`font-mono text-[10px] px-2.5 py-1 rounded transition-all duration-100 ${
                view === 'tree'
                  ? 'bg-zinc-600 text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              TREE
            </button>
          </div>
        </div>
      </header>

      {/* Active view */}
      <div className="flex-1 min-h-0">
        {view === 'engineer' && <EngineerView />}
        {view === 'regulator' && <RegulatorView />}
        {view === 'tree' && <TreeView />}
      </div>
    </div>
  )
}
