import { forwardRef } from 'react'

interface Props {
  children: React.ReactNode
}

const WorkspaceContainer = forwardRef<HTMLDivElement, Props>(({ children }, ref) => {
  return (
    <div
      ref={ref}
      className="flex h-full overflow-x-auto overflow-y-hidden bg-zinc-950"
    >
      {children}
    </div>
  )
})

WorkspaceContainer.displayName = 'WorkspaceContainer'

export default WorkspaceContainer
