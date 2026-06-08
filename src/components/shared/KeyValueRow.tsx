import { ChevronRight } from 'lucide-react'
import type { StatusLevel } from '../../types'

interface Props {
  label: string
  value: string
  unit?: string
  status: StatusLevel
  hasNarrative: boolean
  isSelected: boolean
  onClick: () => void
}

const dotClasses: Record<StatusLevel, string> = {
  ok: 'bg-green-500',
  warning: 'bg-amber-500',
  critical: 'bg-red-500',
  info: 'bg-blue-500',
}

const severityBorderClasses: Record<StatusLevel, string> = {
  ok: 'border-l-4 border-green-500',
  warning: 'border-l-4 border-amber-500',
  critical: 'border-l-4 border-red-500',
  info: 'border-l-4 border-blue-500',
}

export default function KeyValueRow({
  label,
  value,
  unit,
  status,
  hasNarrative,
  isSelected,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-4 py-3.5 flex items-center gap-2
        transition-all duration-100 active:scale-[0.99]
        ${
          isSelected
            ? 'bg-blue-900/30 border-l-2 border-blue-400'
            : `${severityBorderClasses[status]} hover:bg-zinc-800/70`
        }
      `}
    >
      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClasses[status]}`} />
      <span className="font-mono text-xs text-zinc-400 w-36 flex-shrink-0 truncate">
        {label}
      </span>
      <span className="font-mono text-sm text-zinc-100 flex-1 truncate">{value}</span>
      {unit && (
        <span className="font-mono text-xs text-zinc-500 flex-shrink-0">{unit}</span>
      )}
      {hasNarrative && (
        <ChevronRight className="w-3.5 h-3.5 text-zinc-500 flex-shrink-0" />
      )}
    </button>
  )
}
