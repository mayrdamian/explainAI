import { useEffect, useState } from 'react'

type Width = 'sm' | 'md' | 'lg'

interface Props {
  title: string
  subtitle?: string
  width: Width
  isLast?: boolean
  children: React.ReactNode
}

const widthClasses: Record<Width, string> = {
  sm: 'w-72',
  md: 'w-80',
  lg: 'w-96',
}

export default function Column({
  title,
  subtitle,
  width,
  isLast = false,
  children,
}: Props) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      className={[
        'flex flex-col flex-shrink-0 h-full bg-zinc-900',
        widthClasses[width],
        isLast ? '' : 'border-r border-zinc-700',
        'transition-all duration-150 ease-out',
        mounted ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0',
      ].join(' ')}
    >
      <div className="flex-shrink-0 px-4 py-3 bg-zinc-800 border-b border-zinc-700">
        <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          {title}
        </div>
        {subtitle && (
          <div className="font-mono text-xs text-zinc-400 mt-0.5 truncate">{subtitle}</div>
        )}
      </div>
      <div className="flex-1 overflow-y-auto min-h-0">{children}</div>
    </div>
  )
}
