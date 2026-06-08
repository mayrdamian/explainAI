import type { AuditNote } from '../../types'
import SeverityBar from './SeverityBar'
import SeverityBadge from './SeverityBadge'

interface Props {
  note: AuditNote
}

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

export default function AuditNoteCard({ note }: Props) {
  return (
    <SeverityBar severity={note.severity}>
      <div className="bg-zinc-800/40 rounded-r p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Engineer Audit Note
          </span>
          <SeverityBadge severity={note.severity} />
        </div>
        <p className="text-zinc-100 text-sm leading-relaxed">{note.body}</p>
        <div className="flex items-center gap-2 pt-1.5 border-t border-zinc-700/50">
          <span className="font-mono text-xs text-zinc-500">{note.author}</span>
          <span className="text-zinc-700">·</span>
          <span className="font-mono text-xs text-zinc-600">
            {formatTimestamp(note.timestamp)}
          </span>
        </div>
      </div>
    </SeverityBar>
  )
}
