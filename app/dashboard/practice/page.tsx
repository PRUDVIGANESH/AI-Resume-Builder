'use client'

import { useEffect } from 'react'

export default function PracticePage() {
  useEffect(() => {
    localStorage.setItem('prp-step-practice', 'true')
  }, [])

  return (
    <div className="p-8">
      <div className="max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Practice Problems</h1>
        <p className="text-muted-foreground mb-8">
          Solve coding problems and improve your skills
        </p>

        <div className="card">
          <h2 className="text-2xl font-bold text-foreground mb-4">Coming Soon</h2>
          <p className="text-muted-foreground">
            Problem sets are being prepared. Check back soon!
          </p>
        </div>
      </div>
    </div>
  )
}
