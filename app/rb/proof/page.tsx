'use client'

import { useState, useEffect } from 'react'
import { AppNav } from '@/components/layout/app-nav'
import { Check, Copy, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

// --- Constants ---

const PROJECT_STEPS = [
    { id: 'init', label: 'Project Initialization & Layout Structure' },
    { id: 'editor', label: 'Resume Editor (Forms, State Management)' },
    { id: 'preview', label: 'Real-time Preview Engine' },
    { id: 'lists', label: 'Dynamic List Management (Exp, Edu, Projects)' },
    { id: 'export', label: 'PDF Export & Text Copy Features' },
    { id: 'templates', label: 'Template System (Classic, Modern, Minimal)' },
    { id: 'theming', label: 'Color Theme Customization' },
    { id: 'ats', label: 'ATS Scoring & Validation Logic' }
]

const VERIFICATION_CHECKLIST = [
    { id: 'storage', label: 'All form sections save to localStorage' },
    { id: 'live_preview', label: 'Live preview updates in real-time' },
    { id: 'template_switch', label: 'Template switching preserves data' },
    { id: 'theme_persist', label: 'Color theme persists after refresh' },
    { id: 'ats_calc', label: 'ATS score calculates correctly' },
    { id: 'score_update', label: 'Score updates live on edit' },
    { id: 'export_btns', label: 'Export buttons work (copy/download)' },
    { id: 'empty_states', label: 'Empty states handled gracefully' },
    { id: 'mobile', label: 'Mobile responsive layout works' },
    { id: 'console', label: 'No console errors on any page' }
]

const STORAGE_KEY = 'rb_final_submission'

interface SubmissionState {
    steps: Record<string, boolean>
    checklist: Record<string, boolean>
    links: {
        lovable: string
        github: string
        deployed: string
    }
    isShipped: boolean
}

const INITIAL_STATE: SubmissionState = {
    steps: {},
    checklist: {},
    links: {
        lovable: '',
        github: '',
        deployed: ''
    },
    isShipped: false
}

export default function ProofPage() {
    const [state, setState] = useState<SubmissionState>(INITIAL_STATE)
    const [isLoaded, setIsLoaded] = useState(false)

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) {
            try {
                setState(JSON.parse(saved))
            } catch (e) {
                console.error("Failed to load submission state", e)
            }
        }
        setIsLoaded(true)
    }, [])

    // Save to localStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        }
    }, [state, isLoaded])

    const toggleStep = (id: string) => {
        if (state.isShipped) return // Lock if shipped
        setState(prev => ({
            ...prev,
            steps: { ...prev.steps, [id]: !prev.steps[id] }
        }))
    }

    const toggleChecklist = (id: string) => {
        if (state.isShipped) return // Lock if shipped
        setState(prev => ({
            ...prev,
            checklist: { ...prev.checklist, [id]: !prev.checklist[id] }
        }))
    }

    const updateLink = (field: keyof SubmissionState['links'], value: string) => {
        if (state.isShipped) return // Lock if shipped
        setState(prev => ({
            ...prev,
            links: { ...prev.links, [field]: value }
        }))
    }

    const isValidUrl = (url: string) => {
        try {
            new URL(url)
            return url.length > 5
        } catch {
            return false
        }
    }

    const allStepsComplete = PROJECT_STEPS.every(s => state.steps[s.id])
    const allChecklistComplete = VERIFICATION_CHECKLIST.every(c => state.checklist[c.id])
    const allLinksValid = isValidUrl(state.links.lovable) && isValidUrl(state.links.github) && isValidUrl(state.links.deployed)

    const canShip = allStepsComplete && allChecklistComplete && allLinksValid && !state.isShipped

    const handleShip = () => {
        if (!canShip) return

        setState(prev => ({ ...prev, isShipped: true }))
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handleCopy = () => {
        const text = `
AI Resume Builder — Final Submission

Lovable Project: ${state.links.lovable}
GitHub Repository: ${state.links.github}
Live Deployment: ${state.links.deployed}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
`.trim()

        navigator.clipboard.writeText(text)
        toast({
            title: "Submission Copied",
            description: "Ready to submit.",
        })
    }

    if (!isLoaded) return null

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
            <AppNav />

            <div className="max-w-3xl mx-auto px-6 py-12">

                {/* Header & Status */}
                <div className="flex items-end justify-between mb-12 border-b border-slate-200 pb-8">
                    <div>
                        <h1 className="font-serif text-4xl font-bold text-slate-900 mb-2">Proof of Work</h1>
                        <p className="text-slate-500">Final verification and submission generation.</p>
                    </div>
                    <div className={`px-4 py-2 rounded-full font-bold text-sm tracking-wide uppercase flex items-center gap-2 ${state.isShipped ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}>
                        {state.isShipped ? (
                            <>
                                <ShieldCheck className="w-4 h-4" />
                                Shipped
                            </>
                        ) : (
                            <>
                                <div className="w-2 h-2 rounded-full bg-slate-400" />
                                In Progress
                            </>
                        )}
                    </div>
                </div>

                {/* Shipped Confirmation */}
                {state.isShipped && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-6 mb-12 text-center">
                        <h2 className="font-serif text-2xl font-bold text-emerald-900 mb-2">Project 3 Shipped Successfully.</h2>
                        <p className="text-emerald-700 mb-6">Your work has been verified and stamped for submission.</p>
                        <button
                            onClick={handleCopy}
                            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded shadow transition-all"
                        >
                            <Copy className="w-4 h-4" />
                            Copy Final Submission
                        </button>
                    </div>
                )}

                {/* 1. Step Overview */}
                <section className={`mb-12 ${state.isShipped ? 'opacity-70 pointer-events-none grayscale' : ''}`}>
                    <h2 className="font-serif text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">1</span>
                        Project Milestones
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {PROJECT_STEPS.map(step => (
                            <label key={step.id} className="flex items-start gap-3 p-4 bg-white rounded border border-slate-200 cursor-pointer hover:border-slate-300 transition-colors">
                                <div className={`w-5 h-5 rounded border flex items-center justify-center mt-0.5 transition-colors ${state.steps[step.id] ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300'}`}>
                                    {state.steps[step.id] && <Check className="w-3 h-3" />}
                                </div>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={!!state.steps[step.id]}
                                    onChange={() => toggleStep(step.id)}
                                />
                                <span className={`text-sm font-medium ${state.steps[step.id] ? 'text-slate-900' : 'text-slate-500'}`}>
                                    {step.label}
                                </span>
                            </label>
                        ))}
                    </div>
                </section>

                {/* 2. Verification Checklist */}
                <section className={`mb-12 ${state.isShipped ? 'opacity-70 pointer-events-none grayscale' : ''}`}>
                    <h2 className="font-serif text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">2</span>
                        Final Verification
                    </h2>
                    <div className="space-y-3">
                        {VERIFICATION_CHECKLIST.map(item => (
                            <label key={item.id} className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded transition-colors cursor-pointer border-b border-slate-100 last:border-0">
                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${state.checklist[item.id] ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'}`}>
                                    {state.checklist[item.id] && <Check className="w-3 h-3" />}
                                </div>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={!!state.checklist[item.id]}
                                    onChange={() => toggleChecklist(item.id)}
                                />
                                <span className={`text-sm ${state.checklist[item.id] ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                                    {item.label}
                                </span>
                            </label>
                        ))}
                    </div>
                </section>

                {/* 3. Artifact Collection */}
                <section className={`mb-12 ${state.isShipped ? 'opacity-70 pointer-events-none grayscale' : ''}`}>
                    <h2 className="font-serif text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs">3</span>
                        Shipment Artifacts
                    </h2>
                    <div className="space-y-6 bg-white p-6 rounded-lg border border-slate-200">
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Lovable Project Link</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={state.links.lovable}
                                    onChange={(e) => updateLink('lovable', e.target.value)}
                                    placeholder="https://lovable.dev/..."
                                    className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                                />
                                <ExternalLink className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                {state.links.lovable && !isValidUrl(state.links.lovable) && (
                                    <span className="text-xs text-rose-500 mt-1 block">Please enter a valid URL</span>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">GitHub Repository</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={state.links.github}
                                    onChange={(e) => updateLink('github', e.target.value)}
                                    placeholder="https://github.com/..."
                                    className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                                />
                                <ExternalLink className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                {state.links.github && !isValidUrl(state.links.github) && (
                                    <span className="text-xs text-rose-500 mt-1 block">Please enter a valid URL</span>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Live Deployment</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={state.links.deployed}
                                    onChange={(e) => updateLink('deployed', e.target.value)}
                                    placeholder="https://..."
                                    className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                                />
                                <ExternalLink className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                                {state.links.deployed && !isValidUrl(state.links.deployed) && (
                                    <span className="text-xs text-rose-500 mt-1 block">Please enter a valid URL</span>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Shipping Action */}
                {!state.isShipped && (
                    <div className="sticky bottom-6 mt-12">
                        <div className="bg-slate-900 text-white p-4 rounded-lg shadow-xl flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {canShip ? (
                                    <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                ) : (
                                    <AlertCircle className="w-6 h-6 text-slate-400" />
                                )}
                                <div>
                                    <p className="font-bold text-lg">Ready to Ship?</p>
                                    <p className="text-sm text-slate-400">
                                        {canShip
                                            ? "All checks passed. Confirm shipment to lock."
                                            : "Complete all steps and checks above."}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleShip}
                                disabled={!canShip}
                                className={`px-6 py-2 rounded font-bold transition-all ${canShip ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-900' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                            >
                                Ship Project
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}
