'use client'

import { useEffect, useState, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  getHistory,
  calculateDynamicFinalScore,
  updateHistoryWithChanges,
  generateCompanyIntel
} from '@/lib/analysis'
import { AnalysisEntry, CompanyIntel } from '@/lib/types'
import { Download, ArrowLeft, Copy, CheckCircle, Circle, Building2, Briefcase } from 'lucide-react'

function ResultsContent() {
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const [analysis, setAnalysis] = useState<AnalysisEntry | null>(null)
  const [companyIntel, setCompanyIntel] = useState<CompanyIntel | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const history = getHistory()
    const found = history.find((item) => item.id === id)
    if (found) {
      setAnalysis(found)
      setCompanyIntel(generateCompanyIntel(found.company, found.jdText))
    }
    setLoading(false)
  }, [id])

  const handleSkillConfidenceChange = useCallback(
    (skill: string, confidence: 'know' | 'practice') => {
      if (!analysis) return

      const updatedMap = {
        ...analysis.skillConfidenceMap,
        [skill]: confidence,
      }

      const newScore = calculateDynamicFinalScore(
        analysis.baseScore,
        updatedMap
      )

      const updated: AnalysisEntry = {
        ...analysis,
        skillConfidenceMap: updatedMap,
        finalScore: newScore,
        updatedAt: new Date().toISOString(),
      }

      setAnalysis(updated)
      updateHistoryWithChanges(updated)
    },
    [analysis]
  )

  const handleCopy = useCallback((type: 'plan' | 'checklist' | 'questions') => {
    if (!analysis) return
    let text = ''

    if (type === 'plan') {
      text = analysis.plan7Days.map(d => `${d.day} (${d.focus}):\n${d.tasks.map(t => `- ${t}`).join('\n')}`).join('\n\n')
    } else if (type === 'checklist') {
      text = analysis.checklist.map(c => `${c.roundTitle}:\n${c.items.map(i => `- ${i}`).join('\n')}`).join('\n\n')
    } else {
      text = analysis.questions.map((q, idx) => `${idx + 1}. ${q}`).join('\n')
    }

    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }, [analysis])

  const handleDownload = useCallback(() => {
    if (!analysis) return
    const reportText = generateFullReport(analysis)
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportText))
    element.setAttribute('download', `${analysis.company || 'Company'}-${analysis.role || 'Role'}-analysis.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }, [analysis])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-8 text-center">
        <p className="text-muted-foreground">Loading analysis...</p>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="max-w-7xl mx-auto p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Analysis Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The analysis you requested could not be found or the data format is invalid.
          </p>
          <Link href="/dashboard/analyze">
            <Button className="btn-primary">Analyze Another JD</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/dashboard/history" className="flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to History
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {analysis.company || 'Target Company'} - {analysis.role || 'Target Role'}
            </h1>
            <p className="text-muted-foreground">
              Analyzed on {new Date(analysis.createdAt).toLocaleDateString()}
            </p>
          </div>
          <Button onClick={handleDownload} variant="outline" className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Readiness Score */}
      <Card className="mb-6 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">Overall Readiness Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <div className="text-5xl font-bold text-primary mb-2">
                {analysis.finalScore}
              </div>
              <div className="w-full h-4 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${analysis.finalScore}%` }}
                ></div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">Score Breakdown:</p>
              <p>Base Score: {analysis.baseScore}</p>
              <p>Skills Verified: +{(analysis.finalScore - analysis.baseScore)} (Dynamic)</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Intel */}
      {companyIntel && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Company Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-foreground mb-4">Company Profile</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Company</p>
                    <p className="font-semibold text-foreground">
                      {companyIntel.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Industry</p>
                    <p className="font-semibold text-foreground">
                      {companyIntel.industry}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Company Size</p>
                    <p className="font-semibold text-foreground">
                      <Badge variant="secondary">
                        {companyIntel.sizeCategory}
                      </Badge>
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  Typical Hiring Focus
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {companyIntel.hiringFocus}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Round Mapping */}
      {analysis.roundMapping && analysis.roundMapping.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5" />
              Interview Round Flow
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {analysis.roundMapping.map((round, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline connector */}
                  {idx < analysis.roundMapping.length - 1 && (
                    <div className="absolute left-6 top-16 w-0.5 h-12 bg-primary/20"></div>
                  )}

                  <div className="flex gap-6">
                    {/* Timeline dot */}
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                    </div>

                    {/* Round content */}
                    <div className="flex-1 pt-2">
                      <h3 className="font-semibold text-foreground text-lg mb-1">
                        {round.roundTitle}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {round.focusAreas.map((focus, fIdx) => (
                          <Badge key={fIdx} variant="outline" className="text-xs">
                            {focus}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {round.whyItMatters}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Extracted Skills - Interactive */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Key Skills Extracted - Mark Your Confidence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(Object.entries(analysis.extractedSkills) as [string, string[]][]).map(([category, skills]) => (
              skills.length > 0 && (
                <div key={category}>
                  <h4 className="font-semibold text-foreground mb-3 capitalize">{category}</h4>
                  <div className="space-y-2">
                    {skills.map((skill) => {
                      const confidence = analysis.skillConfidenceMap[skill]
                      const isKnown = confidence === 'know'
                      return (
                        <div
                          key={skill}
                          className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{skill}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSkillConfidenceChange(skill, 'know')}
                              className={`flex items-center gap-1 px-3 py-1 rounded text-sm font-medium transition-colors ${isKnown
                                ? 'bg-primary text-white'
                                : 'bg-white border border-border text-foreground hover:bg-primary/5'
                                }`}
                            >
                              <CheckCircle className="w-4 h-4" />
                              I know this
                            </button>
                            <button
                              onClick={() => handleSkillConfidenceChange(skill, 'practice')}
                              className={`flex items-center gap-1 px-3 py-1 rounded text-sm font-medium transition-colors ${!isKnown
                                ? 'bg-primary text-white'
                                : 'bg-white border border-border text-foreground hover:bg-primary/5'
                                }`}
                            >
                              <Circle className="w-4 h-4" />
                              Need practice
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card className="mb-6">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>7-Day Preparation Plan</CardTitle>
          <button
            onClick={() => handleCopy('plan')}
            className="flex items-center gap-2 px-3 py-1 rounded text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied === 'plan' ? 'Copied!' : 'Copy Plan'}
          </button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {analysis.plan7Days.map((dayPlan, idx) => (
              <div key={idx} className="flex gap-4 p-4 border rounded-lg bg-card/50">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-primary text-lg">{idx + 1}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{dayPlan.day}: {dayPlan.focus}</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {dayPlan.tasks.map((task, tIdx) => (
                      <li key={tIdx} className="text-muted-foreground text-sm">
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Round-wise Checklist */}
      <Card className="mb-6">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Round-wise Preparation Checklist</CardTitle>
          <button
            onClick={() => handleCopy('checklist')}
            className="flex items-center gap-2 px-3 py-1 rounded text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied === 'checklist' ? 'Copied!' : 'Copy Checklist'}
          </button>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {analysis.checklist.map((item, idx) => (
              <div key={idx} className="border p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-3 border-b pb-2">{item.roundTitle}</h4>
                <div className="space-y-2">
                  {item.items.map((checkItem, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2">
                      <div className="w-4 h-4 rounded border border-primary/50 mt-0.5" />
                      <span className="text-sm text-foreground">{checkItem}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card className="mb-6">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>10 Likely Interview Questions</CardTitle>
          <button
            onClick={() => handleCopy('questions')}
            className="flex items-center gap-2 px-3 py-1 rounded text-sm font-medium bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied === 'questions' ? 'Copied!' : 'Copy Questions'}
          </button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analysis.questions.map((question, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="font-bold text-primary text-sm">{idx + 1}</span>
                </div>
                <p className="text-foreground">{question}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex gap-4">
        <Button onClick={handleDownload} variant="outline" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download as TXT
        </Button>
        <Link href="/dashboard/analyze">
          <Button className="btn-primary">Analyze Another JD</Button>
        </Link>
        <Link href="/dashboard/history">
          <Button variant="outline">View History</Button>
        </Link>
      </div>
    </div>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto p-8 text-center">
        <p className="text-muted-foreground">Loading analysis...</p>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}

function generateFullReport(analysis: AnalysisEntry): string {
  return `PLACEMENT READINESS ANALYSIS REPORT
=====================================

Company: ${analysis.company || 'N/A'}
Role: ${analysis.role || 'N/A'}
Analysis Date: ${new Date(analysis.createdAt).toLocaleString()}

READINESS SCORE: ${analysis.finalScore}/100
Base Score: ${analysis.baseScore}

========================================
EXTRACTED SKILLS & YOUR CONFIDENCE:
${(Object.entries(analysis.extractedSkills) as [string, string[]][])
      .map(([category, skills]) => skills.length > 0 ? `\n${category}:\n${skills.map(s => `  ${s}: ${analysis.skillConfidenceMap[s] === 'know' ? 'I KNOW THIS' : 'NEED PRACTICE'}`).join('\n')}` : '')
      .join('')}

========================================
7-DAY PREPARATION PLAN:
${analysis.plan7Days.map(d => `\n${d.day} (${d.focus}):\n${d.tasks.map(t => `  - ${t}`).join('\n')}`).join('\n')}

========================================
ROUND-WISE CHECKLIST:
${analysis.checklist.map(c => `\n${c.roundTitle}:\n${c.items.map(i => `  [ ] ${i}`).join('\n')}`).join('\n')}

========================================
LIKELY INTERVIEW QUESTIONS:
${analysis.questions.map((q, idx) => `${idx + 1}. ${q}`).join('\n')}

========================================
Generated by PlacementReady`
}
