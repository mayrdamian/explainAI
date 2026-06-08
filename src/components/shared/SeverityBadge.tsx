import type { StatusLevel } from '../../types'

interface Props {
  severity: StatusLevel
  className?: string
}

const classes: Record<StatusLevel, string> = {
  ok: 'bg-green-900/60 text-green-300 border border-green-700',
  warning: 'bg-amber-900/60 text-amber-300 border border-amber-600',
  critical: 'bg-red-900/60 text-red-300 border border-red-600',
  info: 'bg-blue-900/60 text-blue-300 border border-blue-600',
}

const labels: Record<StatusLevel, string> = {
  ok: 'OK',
  warning: 'WARN',
  critical: 'CRIT',
  info: 'INFO',
}

export default function SeverityBadge({ severity, className = '' }: Props) {
  return (
    <span
      className={`font-mono text-[10px] px-1.5 py-0.5 rounded tracking-wide ${classes[severity]} ${className}`}
    >
      {labels[severity]}
    </span>
  )
}
