'use client'

import { AppNav } from '@/components/layout/app-nav'

export default function ProofPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <AppNav />

            <main className="flex-1 p-10 flex flex-col items-center justify-center text-center">
                <h1 className="font-serif text-4xl font-bold text-calm mb-4">Proof of Work</h1>
                <p className="text-muted-calm max-w-lg mb-8">
                    This route is reserved for verifying the build artifacts and final submission status.
                </p>

                <div className="bg-card border border-border rounded-lg p-8 w-full max-w-2xl">
                    <div className="text-sm text-left font-mono bg-secondary p-4 rounded text-calm">
                        {`{
  "project": "AI Resume Builder",
  "status": "Skeleton Complete",
  "features": [
     "Live Preview",
     "Local Storage Persistence",
     "Premium Layout",
     "Multi-section Editor"
  ]
}`}
                    </div>
                </div>
            </main>
        </div>
    )
}
