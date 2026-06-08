import type { Counterfactual } from '../../types'

interface Props {
  counterfactual: Counterfactual
}

export default function CounterfactualCard({ counterfactual }: Props) {
  return (
    <div className="border-l-4 border-zinc-600 bg-zinc-800/30 rounded-r p-3 space-y-3">
      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
        Counterfactual Analysis
      </span>
      <div className="space-y-3">
        <div>
          <div className="font-mono text-[10px] uppercase text-zinc-600 mb-1.5 tracking-wide">
            If Scenario
          </div>
          <p className="text-zinc-300 text-sm leading-relaxed italic">
            {counterfactual.scenario}
          </p>
        </div>
        <div className="border-t border-zinc-700/50 pt-3">
          <div className="font-mono text-[10px] uppercase text-zinc-600 mb-1.5 tracking-wide">
            Then Outcome
          </div>
          <p className="text-zinc-100 text-sm font-medium">{counterfactual.outcome}</p>
        </div>
      </div>
    </div>
  )
}
