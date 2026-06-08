interface Props {
  value: string
}

export default function Timestamp({ value }: Props) {
  return (
    <span className="font-mono text-xs text-cyan-400 tabular-nums tracking-tight">
      {value}
    </span>
  )
}
