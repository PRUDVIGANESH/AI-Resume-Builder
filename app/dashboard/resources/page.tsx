'use client'

import { useEffect } from 'react'

export default function ResourcesPage() {
  useEffect(() => {
    localStorage.setItem('prp-step-resources', 'true')
  }, [])

  return (
    <div className="p-8">
      <div className="max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Resources</h1>
        <p className="text-muted-foreground mb-8">
          Curated learning materials and guides
        </p>

        <div className="card">
          <h2 className="text-2xl font-bold text-foreground mb-4">Coming Soon</h2>
          <p className="text-muted-foreground">
            Educational resources are being prepared. Check back soon!
          </p>
        </div>
      </div>
    </div>
  )
}
