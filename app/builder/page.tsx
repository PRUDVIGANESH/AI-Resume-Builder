'use client'

import { AppNav } from '@/components/layout/app-nav'
import { ResumeForm } from '@/components/resume/resume-form'
import { ResumePreview } from '@/components/resume/resume-preview'
import { AtsScore } from '@/components/resume/ats-score'
import { useResume } from '@/hooks/use-resume'
import { ThemePicker } from '@/components/resume/theme-picker'

export default function BuilderPage() {
    const { resume, actions, isLoaded } = useResume()

    if (!isLoaded) return <div className="text-center p-10 text-muted-calm">Loading builder...</div>

    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <AppNav />

            <main className="flex-1 flex overflow-hidden h-[calc(100vh-64px)]">
                {/* Left: Editor (Scrollable) */}
                <div className="w-1/2 overflow-y-auto border-r border-border bg-background p-8">
                    <div className="max-w-xl mx-auto">
                        <div className="flex items-center justify-between mb-8">
                            <h1 className="font-serif text-3xl font-bold text-calm">Editor</h1>
                            <button
                                onClick={actions.loadSampleData}
                                className="text-sm text-primary hover:underline"
                            >
                                Load Sample Data
                            </button>
                        </div>

                        {/* ATS Score Integration */}
                        <AtsScore resume={resume} />

                        <ResumeForm resume={resume} actions={actions} />
                    </div>
                </div>

                {/* Right: Live Preview (Scrollable or Fixed?) */}
                <div className="w-1/2 bg-secondary/30 overflow-y-auto p-8 flex flex-col items-center">
                    <div className="w-full max-w-[210mm]">
                        <ThemePicker
                            currentTemplate={resume.template}
                            currentColor={resume.themeColor}
                            onTemplateChange={actions.setTemplate}
                            onColorChange={actions.setThemeColor}
                        />
                    </div>

                    <div className="transform origin-top w-full flex justify-center">
                        <ResumePreview data={resume} />
                    </div>
                </div>
            </main>
        </div>
    )
}
