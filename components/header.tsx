'use client'

import { User } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-border bg-card px-8 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">Placement Prep</h2>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  )
}
