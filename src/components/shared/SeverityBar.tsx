import type { StatusLevel } from '../../types'

interface Props {
  severity: StatusLevel
  children: React.ReactNode
  className?: string
}

const borderClasses: Record<StatusLevel, string> = {
  ok: 'border-l-4 border-green-500',
  warning: 'border-l-4 border-amber-500',
  critical: 'border-l-4 border-red-500',
  info: 'border-l-4 border-blue-500',
}

export default function SeverityBar({ severity, children, className = '' }: Props) {
  return (
    <div className={`${borderClasses[severity]} ${className}`}>
      {children}
    </div>
  )
}
