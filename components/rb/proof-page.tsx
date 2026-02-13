'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useRbProgress } from '@/hooks/use-rb-progress'
import { RB_STEPS } from '@/lib/rb-steps'

export function ProofPage() {
    const router = useRouter()
    const { state, isLoaded } = useRbProgress()
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deploy: ''
    })
    const [copied, setCopied] = useState(false)

    const allStepsCompleted = state.maxStepUnlocked > 8 || state.completed

    const handleCopy = () => {
        const submission = `
Project: AI Resume Builder
Status: ${allStepsCompleted ? 'COMPLETED' : 'IN PROGRESS'}

Lovable Link: ${links.lovable}
GitHub Repo: ${links.github}
Deployed App: ${links.deploy}

Steps Completed:
${RB_STEPS.map((step, i) => `${step.id}: ${state.artifacts[i + 1] ? '✅' : '❌'}`).join('\n')}
    `.trim()

        navigator.clipboard.writeText(submission)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    if (!isLoaded) return <div>Loading...</div>

    return (
        <div className="min-h-screen bg-background text-foreground font-sans p-8 flex justify-center">
            <div className="max-w-2xl w-full space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-serif font-bold text-calm">Project Submission</h1>
                    <p className="text-muted-calm">Verify your work and submit the final artifacts.</p>
                </div>

                {/* Status Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {RB_STEPS.map((step, i) => {
                        const isDone = state.artifacts[i + 1]
                        return (
                            <div key={step.id} className={`p-4 border rounded-lg text-center ${isDone ? 'bg-secondary/20 border-primary/20' : 'bg-card border-border'}`}>
                                <div className={`text-2xl mb-2 ${isDone ? 'text-primary' : 'text-muted-foreground'}`}>
                                    {isDone ? '✓' : '•'}
                                </div>
                                <div className="text-xs font-medium uppercase tracking-wider text-muted-calm">
                                    {step.id}
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="bg-card border border-border rounded-lg p-6 space-y-6">
                    <h3 className="font-serif text-xl font-bold text-calm">Project Links</h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-muted-calm mb-1">Lovable Project Link</label>
                            <input
                                type="text"
                                value={links.lovable}
                                onChange={e => setLinks({ ...links, lovable: e.target.value })}
                                placeholder="https://lovable.dev/..."
                                className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-calm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-muted-calm mb-1">GitHub Repository</label>
                            <input
                                type="text"
                                value={links.github}
                                onChange={e => setLinks({ ...links, github: e.target.value })}
                                placeholder="https://github.com/..."
                                className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-calm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-muted-calm mb-1">Deployed URL</label>
                            <input
                                type="text"
                                value={links.deploy}
                                onChange={e => setLinks({ ...links, deploy: e.target.value })}
                                placeholder="https://..."
                                className="w-full bg-secondary/50 border border-border rounded px-4 py-2 text-calm focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleCopy}
                    className="w-full btn-primary py-4 text-lg font-bold"
                >
                    {copied ? '✓ Copied to Clipboard' : 'Copy Final Submission'}
                </button>
            </div>
        </div>
    )
}
