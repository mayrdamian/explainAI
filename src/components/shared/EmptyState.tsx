interface Props {
  message?: string
  hint?: string
}

export default function EmptyState({
  message = 'Select an item to inspect',
  hint,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
      <div className="w-10 h-10 border-2 border-zinc-700 rounded-full flex items-center justify-center mb-4">
        <div className="w-2.5 h-2.5 bg-zinc-700 rounded-full" />
      </div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-600">{message}</p>
      {hint && (
        <p className="font-mono text-[10px] text-zinc-700 mt-2">{hint}</p>
      )}
    </div>
  )
}
