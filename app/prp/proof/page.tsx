'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { CheckCircle2, Circle, AlertCircle, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { getHistory } from '@/lib/analysis'

export default function ProofPage() {
    const router = useRouter()

    // State
    const [isLoaded, setIsLoaded] = useState(false)
    const [stepsStatus, setStepsStatus] = useState<Record<string, boolean>>({
        'analyze': false,
        'history': false,
        'practice': false,
        'assessments': false,
        'resources': false,
        'profile': false,
        'checklist': false
    })

    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    })

    const [copied, setCopied] = useState(false)

    // Load Data
    useEffect(() => {
        // Load Links
        const savedLinks = localStorage.getItem('prp_final_submission')
        if (savedLinks) {
            try {
                setLinks(JSON.parse(savedLinks))
            } catch (e) {
                console.error(e)
            }
        }

        // Check Steps
        const history = getHistory()
        const checklistSaved = localStorage.getItem('prp-test-checklist')
        let checklistPassed = false
        if (checklistSaved) {
            try {
                const items = JSON.parse(checklistSaved)
                checklistPassed = Array.isArray(items) && items.length === 10
            } catch (e) { }
        }

        setStepsStatus({
            'analyze': history.length > 0,
            'history': history.length > 0, // Implicit if analysis exists
            'practice': localStorage.getItem('prp-step-practice') === 'true',
            'assessments': localStorage.getItem('prp-step-assessments') === 'true',
            'resources': localStorage.getItem('prp-step-resources') === 'true',
            'profile': localStorage.getItem('prp-step-profile') === 'true',
            'checklist': checklistPassed
        })

        setIsLoaded(true)
    }, [])

    // Save links on change
    const handleLinkChange = (field: keyof typeof links, value: string) => {
        const newLinks = { ...links, [field]: value }
        setLinks(newLinks)
        localStorage.setItem('prp_final_submission', JSON.stringify(newLinks))
    }

    // Validation
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
    const isUrlValid = (url: string) => url.length > 0 && urlRegex.test(url)

    const linksValid = isUrlValid(links.lovable) && isUrlValid(links.github) && isUrlValid(links.deployed)
    const allStepsComplete = Object.values(stepsStatus).every(s => s)
    const isShippable = allStepsComplete && linksValid

    // Copy Function
    const handleCopy = () => {
        const text = `
------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------
`.trim()

        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    if (!isLoaded) return null

    return (
        <div className="min-h-screen bg-neutral-50 p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary/80 font-medium">
                        <ShieldCheck className="w-5 h-5" />
                        <span>Proof of Work</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                            Final Submission
                        </h1>
                        <Badge variant={isShippable ? "default" : "secondary"} className={`text-base px-4 py-1.5 ${isShippable ? 'bg-green-600 hover:bg-green-700' : ''}`}>
                            {isShippable ? "SHIPPED" : "IN PROGRESS"}
                        </Badge>
                    </div>
                    <p className="text-neutral-500 max-w-2xl">
                        Complete all steps and provide artifact links to generate your final submission ticket.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* Left Col: Steps */}
                    <Card className="md:col-span-1 h-fit">
                        <CardHeader>
                            <CardTitle className="text-lg">Step Completion</CardTitle>
                            <CardDescription>System usage verification</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { id: 'analyze', label: 'Analyze JD' },
                                { id: 'history', label: 'History' },
                                { id: 'practice', label: 'Practice' },
                                { id: 'assessments', label: 'Assessments' },
                                { id: 'resources', label: 'Resources' },
                                { id: 'profile', label: 'Profile' },
                                { id: 'checklist', label: 'QA Checklist' },
                            ].map((step) => (
                                <div key={step.id} className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">{step.label}</span>
                                    {stepsStatus[step.id] ? (
                                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                                    ) : (
                                        <Circle className="w-5 h-5 text-neutral-300" />
                                    )}
                                </div>
                            ))}

                            {/* The 8th "Step" is implicitly the Links themselves, but user asked for 8 steps on list
                               Let's add the 8th one as "Submission Links" which updates live
                             */}
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-neutral-600">Artifact Links</span>
                                {linksValid ? (
                                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                                ) : (
                                    <Circle className="w-5 h-5 text-neutral-300" />
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Right Col: Forms & Final */}
                    <div className="md:col-span-2 space-y-6">

                        {/* Shipped Message */}
                        {isShippable && (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                                        <CheckCircle2 className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-green-900 text-lg">You built a real product.</h3>
                                        <p className="text-green-800 leading-relaxed">
                                            Not a tutorial. Not a clone.<br />
                                            A structured tool that solves a real problem.<br />
                                            <span className="font-semibold block mt-2">This is your proof of work.</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Link Inputs */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Project Artifacts</CardTitle>
                                <CardDescription>Required for final verification status.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label>Lovable Project Link</Label>
                                    <Input
                                        placeholder="https://lovable.dev/..."
                                        value={links.lovable}
                                        onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                        className={links.lovable && !isUrlValid(links.lovable) ? "border-red-300 focus-visible:ring-red-200" : ""}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>GitHub Repository</Label>
                                    <Input
                                        placeholder="https://github.com/..."
                                        value={links.github}
                                        onChange={(e) => handleLinkChange('github', e.target.value)}
                                        className={links.github && !isUrlValid(links.github) ? "border-red-300 focus-visible:ring-red-200" : ""}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Deployed URL</Label>
                                    <Input
                                        placeholder="https://vercel.app/..."
                                        value={links.deployed}
                                        onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                        className={links.deployed && !isUrlValid(links.deployed) ? "border-red-300 focus-visible:ring-red-200" : ""}
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Export */}
                        <Card className={!isShippable ? "opacity-75" : ""}>
                            <CardHeader>
                                <CardTitle>Final Submission</CardTitle>
                                <CardDescription>Generate the formatted submission ticket.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-neutral-950 text-neutral-300 p-4 rounded-lg font-mono text-sm leading-relaxed mb-4 overflow-x-auto whitespace-pre-wrap">
                                    {`Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable || '...'}
GitHub Repository: ${links.github || '...'}
Live Deployment: ${links.deployed || '...'}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence`}
                                </div>

                                <Button
                                    className="w-full h-12 text-base gap-2"
                                    onClick={handleCopy}
                                    disabled={!isShippable}
                                >
                                    {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                    {copied ? "Copied to Clipboard" : "Copy Final Submission"}
                                </Button>

                                {!isShippable && (
                                    <p className="text-center text-xs text-neutral-500 mt-3">
                                        Complete all steps and enter valid links to unlock.
                                    </p>
                                )}
                            </CardContent>
                        </Card>

                    </div>
                </div>
            </div>
        </div>
    )
}
