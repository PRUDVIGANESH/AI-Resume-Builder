'use client'

import { useState } from 'react'

interface ProofCheckItem {
  id: string
  label: string
  completed: boolean
}

interface ProofFooterProps {
  items?: ProofCheckItem[]
  onToggle?: (id: string) => void
}

const DEFAULT_ITEMS: ProofCheckItem[] = [
  { id: 'ui', label: 'UI Built', completed: false },
  { id: 'logic', label: 'Logic Working', completed: false },
  { id: 'test', label: 'Test Passed', completed: false },
  { id: 'deploy', label: 'Deployed', completed: false },
]

export function ProofFooter({ items = DEFAULT_ITEMS, onToggle }: ProofFooterProps) {
  const [checks, setChecks] = useState<ProofCheckItem[]>(items)

  const handleToggle = (id: string) => {
    const updated = checks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    )
    setChecks(updated)
    onToggle?.(id)
  }

  const completedCount = checks.filter((item) => item.completed).length
  const totalCount = checks.length

  return (
    <div className="border-t border-border bg-card sticky bottom-0 z-30">
      <div className="max-w-full px-lg py-md">
        <div className="flex items-center justify-between gap-md">
          {/* Checklist */}
          <div className="flex flex-wrap items-center gap-lg">
            {checks.map((item) => (
              <label
                key={item.id}
                className="flex items-center gap-sm cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => handleToggle(item.id)}
                  className="w-5 h-5 accent-primary cursor-pointer"
                />
                <span
                  className={`text-sm font-medium ${
                    item.completed
                      ? 'text-muted-calm line-through'
                      : 'text-calm'
                  }`}
                >
                  {item.label}
                </span>
              </label>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="text-sm text-muted-calm font-medium">
            {completedCount}/{totalCount}
          </div>
        </div>
      </div>
    </div>
  )
}
