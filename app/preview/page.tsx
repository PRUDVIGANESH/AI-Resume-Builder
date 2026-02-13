'use client'

import { useState } from 'react'
import { AppNav } from '@/components/layout/app-nav'
import { ResumePreview } from '@/components/resume/resume-preview'
import { useResume } from '@/hooks/use-resume'
import { generatePlainTextResume } from '@/lib/export-utils'
import { useToast } from '@/hooks/use-toast'
import { Printer, Copy, AlertTriangle } from 'lucide-react'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import { AtsCircle } from '@/components/resume/ats-circle'
import { calculateAtsScore } from '@/lib/ats-scoring'

export default function PreviewPage() {
    const { resume, isLoaded } = useResume()
    const { toast } = useToast()
    const [showValidation, setShowValidation] = useState(false)
    const [pendingAction, setPendingAction] = useState<'print' | 'copy' | null>(null)

    if (!isLoaded) return <div className="text-center p-10 text-muted-calm">Loading preview...</div>

    const { score, suggestions } = calculateAtsScore(resume)

    const validateResume = () => {
        const issues = []
        if (!resume.personalInfo.fullName) issues.push("Full Name")
        if (resume.experience.length === 0 && resume.projects.length === 0) issues.push("Experience or Projects")

        return issues
    }

    const handleExport = (action: 'print' | 'copy') => {
        const issues = validateResume()
        if (issues.length > 0) {
            setPendingAction(action)
            setShowValidation(true)
        } else {
            executeExport(action)
        }
    }

    const executeExport = (action: 'print' | 'copy') => {
        if (action === 'print') {
            toast({
                title: "PDF Export Ready",
                description: "Check your downloads folder for the PDF file.",
            })
            setTimeout(() => {
                window.print()
            }, 500)
        } else {
            const text = generatePlainTextResume(resume)
            navigator.clipboard.writeText(text)
            toast({
                title: "Resume Copied",
                description: "Your resume has been copied to clipboard as plain text.",
            })
        }
        setShowValidation(false)
        setPendingAction(null)
    }

    return (
        <div className="min-h-screen bg-secondary/10 flex flex-col font-sans">
            <AppNav />

            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-[210mm] mx-auto space-y-6">
                    {/* Actions Row */}
                    <div className="flex justify-between items-center print:hidden">
                        <h1 className="text-2xl font-serif font-bold text-calm">Preview & Export</h1>
                        <div className="flex gap-3">
                            <button
                                onClick={() => handleExport('print')}
                                className="btn-primary flex items-center gap-2 shadow-sm"
                            >
                                <Printer className="w-4 h-4" />
                                Print / PDF
                            </button>
                            <button
                                onClick={() => handleExport('copy')}
                                className="btn-secondary flex items-center gap-2 bg-white shadow-sm"
                            >
                                <Copy className="w-4 h-4" />
                                Copy Text
                            </button>
                        </div>
                    </div>

                    {/* ATS Score Indicator */}
                    <AtsCircle score={score} suggestions={suggestions} />

                    {/* Resume Preview */}
                    <div className="bg-white shadow-lg mx-auto print:shadow-none print:mx-0">
                        <ResumePreview data={resume} />
                    </div>
                </div>

                <AlertDialog open={showValidation} onOpenChange={setShowValidation}>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle className="flex items-center gap-2 text-amber-600">
                                <AlertTriangle className="w-5 h-5" />
                                Resume Incomplete
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Your resume is missing key information ({validateResume().join(', ')}).
                                It may look unprofessional if exported now.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={() => { setShowValidation(false); setPendingAction(null) }}>
                                Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => pendingAction && executeExport(pendingAction)}
                                className="bg-amber-600 hover:bg-amber-700"
                            >
                                Proceed Anyway
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </main>
        </div>
    )
}
