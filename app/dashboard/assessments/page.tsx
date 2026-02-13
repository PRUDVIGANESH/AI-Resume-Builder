'use client'

import { useEffect } from 'react'

export default function AssessmentsPage() {
  useEffect(() => {
    localStorage.setItem('prp-step-assessments', 'true')
  }, [])

  return (
    <div className="p-8">
      <div className="max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Mock Interviews</h1>
        <p className="text-muted-foreground mb-8">
          Conduct realistic interview sessions
        </p>

        <div className="card">
          <h2 className="text-2xl font-bold text-foreground mb-4">Coming Soon</h2>
          <p className="text-muted-foreground">
            Interview modules are being prepared. Check back soon!
          </p>
        </div>
      </div>
    </div>
  )
}
