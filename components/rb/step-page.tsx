'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { TopBar } from '@/components/system/top-bar'
import { ContextHeader } from '@/components/system/context-header'
import { WorkspaceLayout } from '@/components/system/workspace-layout'
import { SecondaryPanel } from '@/components/system/secondary-panel'
import { useRbProgress } from '@/hooks/use-rb-progress'
import { RB_STEPS } from '@/lib/rb-steps'

interface StepPageProps {
    stepIndex: number // 0-7
}

export function StepPage({ stepIndex }: StepPageProps) {
    const router = useRouter()
    const { state, isLoaded, markStepComplete, canAccessStep } = useRbProgress()
    const stepData = RB_STEPS[stepIndex]
    const currentStepNum = stepIndex + 1

    const [artifact, setArtifact] = useState('')
    const [status, setStatus] = useState<'Not Started' | 'In Progress' | 'Shipped'>('Not Started')

    useEffect(() => {
        if (isLoaded) {
            if (!canAccessStep(currentStepNum)) {
                // Redirect to latest unlocked step if trying to access locked step
                // But only if we are strictly attempting to jump ahead.
                // For now, let's just warn or redirect to max unlocked.
                const max = state.maxStepUnlocked
                const slug = RB_STEPS[max - 1].id
                router.replace(`/rb/${slug}`)
            }

            // Load saved artifact if any
            if (state.artifacts[currentStepNum]) {
                setArtifact(state.artifacts[currentStepNum])
                setStatus('Shipped')
            } else {
                setStatus('In Progress')
            }
        }
    }, [isLoaded, currentStepNum, canAccessStep, state.maxStepUnlocked, state.artifacts, router])

    const handleCopy = () => {
        // Just copy logic handled in component, maybe we verify?
    }

    const handleItWorked = () => {
        // Only allow if artifact is present? 
        // Wait, the user "Builds in Lovable" then pastes the artifact?
        // "Build panel: Copy This Into Lovable -> textarea -> It Worked"
        // So the artifact IS the code/result they paste back?
        // Or do they just click "It Worked"?
        // "Next disabled until artifact uploaded."
        // Let's assume hitting "It Worked" implies success and we save a placeholder or what they typed.

        // For now, let's treat "It Worked" as the trigger to unlock next.
        // We can simulate an "artifact" being the confirmation.

        markStepComplete(currentStepNum, 'completed')
        setStatus('Shipped')
    }

    const handleNext = () => {
        if (currentStepNum < 8) {
            const nextSlug = RB_STEPS[stepIndex + 1].id
            router.push(`/rb/${nextSlug}`)
        } else {
            router.push('/rb/proof')
        }
    }

    const handlePrev = () => {
        if (stepIndex > 0) {
            const prevSlug = RB_STEPS[stepIndex - 1].id
            router.push(`/rb/${prevSlug}`)
        }
    }

    if (!isLoaded) return <div className="p-10 text-calm">Loading...</div>

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">
            <TopBar
                projectName="AI Resume Builder"
                currentStep={currentStepNum}
                totalSteps={8}
                status={status}
            />

            <WorkspaceLayout
                primary={
                    <div className="space-y-8">
                        <ContextHeader
                            headline={stepData.headline}
                            subtext={stepData.subtext}
                        />

                        {/* Main Content Area - Just a placeholder or instructions? */}
                        <div className="prose prose-stone max-w-none">
                            <p className="text-lg text-muted-foreground">
                                Copy the prompt from the right panel and run it in your AI coding assistant (Lovable/Cursor).
                                Once you have the result, confirm it works to proceed.
                            </p>
                            <div className="mt-8 p-6 bg-secondary/30 border border-border rounded-lg">
                                <h3 className="text-xl font-serif font-bold text-calm mb-4">Step Objective</h3>
                                <p>{stepData.description}</p>
                            </div>
                        </div>

                        {/* Navigation Footer for Workspace */}
                        <div className="flex items-center justify-between pt-10 border-t border-border mt-10">
                            <button
                                onClick={handlePrev}
                                disabled={stepIndex === 0}
                                className="px-4 py-2 text-muted-calm hover:text-calm disabled:opacity-50"
                            >
                                ← Previous
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={status !== 'Shipped'}
                                className="px-6 py-2 bg-primary text-primary-foreground rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/90 transition"
                            >
                                Next Step →
                            </button>
                        </div>
                    </div>
                }
                secondary={
                    <SecondaryPanel
                        stepTitle={`Step ${currentStepNum}: ${stepData.title}`}
                        stepDescription="Copy this prompt to generate the code."
                        prompt={stepData.prompt}
                        onCopy={handleCopy}
                        onSuccess={handleItWorked}
                        onError={() => setStatus('In Progress')} // Reset?
                        onBuild={() => window.open('https://lovable.dev/projects', '_blank')}
                        onAddScreenshot={() => alert('Screenshot feature coming soon')}
                    />
                }
            />
        </div>
    )
}
