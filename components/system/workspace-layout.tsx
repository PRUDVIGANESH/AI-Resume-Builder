import { ReactNode } from 'react'

interface WorkspaceLayoutProps {
  primary: ReactNode
  secondary: ReactNode
}

export function WorkspaceLayout({ primary, secondary }: WorkspaceLayoutProps) {
  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Primary Workspace - 70% */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-lg py-xl">
          {primary}
        </div>
      </div>

      {/* Secondary Panel - 30% */}
      <div className="hidden lg:block w-[30%] max-w-sm">
        {secondary}
      </div>
    </div>
  )
}
