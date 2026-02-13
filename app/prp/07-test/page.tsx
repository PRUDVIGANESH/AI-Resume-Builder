'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, CheckCircle2, FlaskConical, Ship, RotateCcw } from 'lucide-react'
import Link from 'next/link'

interface ChecklistItem {
    id: string
    label: string
    hint: string
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
    { id: 'jd-validation', label: 'JD required validation works', hint: 'Try submitting empty JD on analyze page' },
    { id: 'short-jd', label: 'Short JD warning shows for <200 chars', hint: 'Submit short text (e.g. "Software Engineer")' },
    { id: 'skills-group', label: 'Skills extraction groups correctly', hint: 'Check result categories in Analysis' },
    { id: 'round-mapping', label: 'Round mapping changes based on company + skills', hint: 'Verify specific rounds in Results' },
    { id: 'score-calc', label: 'Score calculation is deterministic', hint: 'Same input should yield same base score' },
    { id: 'skill-toggles', label: 'Skill toggles update score live', hint: 'Click "I know this" / "Need practice" in Results' },
    { id: 'persistence', label: 'Changes persist after refresh', hint: 'Reload page after changing confidence scores' },
    { id: 'history-save', label: 'History saves and loads correctly', hint: 'Check History tab for recent entries' },
    { id: 'export-buttons', label: 'Export buttons copy the correct content', hint: 'Test "Copy Report" functionality' },
    { id: 'console-errors', label: 'No console errors on core pages', hint: 'Check Browser DevTools Console' },
]

export default function TestPage() {
    const router = useRouter()
    const [checkedItems, setCheckedItems] = useState<string[]>([])
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        // Load from localStorage on mount
        const saved = localStorage.getItem('prp-test-checklist')
        if (saved) {
            try {
                setCheckedItems(JSON.parse(saved))
            } catch (e) {
                console.error('Failed to parse checklist', e)
            }
        }
        setIsLoaded(true)
    }, [])

    const handleToggle = (id: string) => {
        const newChecked = checkedItems.includes(id)
            ? checkedItems.filter(item => item !== id)
            : [...checkedItems, id]

        setCheckedItems(newChecked)
        localStorage.setItem('prp-test-checklist', JSON.stringify(newChecked))
    }

    const handleReset = () => {
        if (confirm('Are you sure you want to reset the checklist?')) {
            setCheckedItems([])
            localStorage.removeItem('prp-test-checklist')
        }
    }

    const allPassed = checkedItems.length === CHECKLIST_ITEMS.length
    const progress = Math.round((checkedItems.length / CHECKLIST_ITEMS.length) * 100)

    if (!isLoaded) return <div className="p-8 text-center">Loading QA System...</div>

    return (
        <div className="min-h-screen bg-neutral-50 p-8 font-sans">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* Header */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary/80 font-medium">
                        <FlaskConical className="w-5 h-5" />
                        <span>System Verification</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                        Placement Readiness Platform QA
                    </h1>
                    <p className="text-neutral-500">
                        Verify all system components before enabling the shipping sequence.
                    </p>
                </div>

                {/* Status Card */}
                <Card className="border-neutral-200 shadow-sm">
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle>Test Progress</CardTitle>
                            <Badge variant={allPassed ? "default" : "secondary"} className="text-base px-3 py-1">
                                {checkedItems.length} / {CHECKLIST_ITEMS.length} Passed
                            </Badge>
                        </div>
                        <div className="h-2 w-full bg-neutral-100 rounded-full mt-4 overflow-hidden">
                            <div
                                className={`h-full transition-all duration-500 ease-out ${allPassed ? 'bg-primary' : 'bg-neutral-400'}`}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {!allPassed ? (
                            <Alert variant="destructive">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>System Integrity Check Failed</AlertTitle>
                                <AlertDescription>
                                    You must verify all 10 items before you can proceed to shipping.
                                </AlertDescription>
                            </Alert>
                        ) : (
                            <Alert className="bg-green-50 text-green-900 border-green-200">
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                <AlertTitle className="text-green-800 font-semibold">Ready for Deployment</AlertTitle>
                                <AlertDescription className="text-green-700">
                                    All systems nominal. You may now proceed to the shipping sequence.
                                </AlertDescription>
                            </Alert>
                        )}
                    </CardContent>
                </Card>

                {/* Checklist */}
                <div className="grid gap-3">
                    {CHECKLIST_ITEMS.map((item) => (
                        <div
                            key={item.id}
                            className={`
                        group flex items-start gap-4 p-4 rounded-xl border bg-white transition-all
                        ${checkedItems.includes(item.id)
                                    ? 'border-green-200 bg-green-50/30'
                                    : 'border-neutral-200 hover:border-primary/30 hover:shadow-sm'}
                    `}
                        >
                            <Checkbox
                                id={item.id}
                                checked={checkedItems.includes(item.id)}
                                onCheckedChange={() => handleToggle(item.id)}
                                className="mt-1"
                            />
                            <div className="grid gap-1.5 leading-none">
                                <label
                                    htmlFor={item.id}
                                    className={`
                                text-sm font-semibold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer
                                ${checkedItems.includes(item.id) ? 'text-green-900' : 'text-neutral-900'}
                            `}
                                >
                                    {item.label}
                                </label>
                                <p className="text-sm text-neutral-500">
                                    <span className="font-medium text-xs uppercase tracking-wider text-neutral-400 mr-2">How to test:</span>
                                    {item.hint}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-neutral-200">
                    <Button
                        variant="ghost"
                        onClick={handleReset}
                        className="text-neutral-500 hover:text-destructive hover:bg-destructive/10"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset Checklist
                    </Button>

                    <Button
                        asChild
                        disabled={!allPassed}
                        className={`
                    px-8 py-6 text-lg transition-all
                    ${allPassed ? 'shadow-lg shadow-primary/20' : 'opacity-50 cursor-not-allowed'}
                `}
                    >
                        {allPassed ? (
                            <Link href="/prp/08-ship">
                                <Ship className="w-5 h-5 mr-2" />
                                Proceed to Ship
                            </Link>
                        ) : (
                            <span className="flex items-center">
                                <Ship className="w-5 h-5 mr-2" />
                                Locked
                            </span>
                        )}
                    </Button>
                </div>

            </div>
        </div>
    )
}
