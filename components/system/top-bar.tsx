interface TopBarProps {
  projectName: string
  currentStep: number
  totalSteps: number
  status: 'Not Started' | 'In Progress' | 'Shipped'
}

export function TopBar({
  projectName,
  currentStep,
  totalSteps,
  status,
}: TopBarProps) {
  const statusColor =
    status === 'Shipped'
      ? 'text-success'
      : status === 'In Progress'
        ? 'text-warning'
        : 'text-muted-foreground'

  return (
    <div className="border-b border-border bg-card sticky top-0 z-40">
      <div className="max-w-full px-lg py-sm flex items-center justify-between">
        {/* Left: Project Name */}
        <div className="min-w-0">
          <h3 className="font-serif font-bold text-lg text-calm">
            {projectName}
          </h3>
        </div>

        {/* Center: Progress */}
        <div className="flex items-center gap-md">
          <div className="text-sm text-muted-calm">
            Step {currentStep} of {totalSteps}
          </div>
          <div className="w-32 h-1 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-calm"
              style={{
                width: `${(currentStep / totalSteps) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Right: Status Badge */}
        <div className={`text-sm font-medium ${statusColor}`}>
          {status}
        </div>
      </div>
    </div>
  )
}
