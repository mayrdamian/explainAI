interface Props {
  narrative: string
}

export default function IncidentNarrativeCard({ narrative }: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Incident Summary
        </div>
        <div className="flex-1 h-px bg-zinc-700" />
      </div>
      <p className="text-zinc-200 text-sm leading-relaxed">{narrative}</p>
    </div>
  )
}
