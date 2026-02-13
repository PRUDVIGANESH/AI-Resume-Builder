'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import {
  extractSkills,
  calculateBaseReadinessScore,
  calculateDynamicFinalScore,
  generateChecklist,
  generate7DayPlan,
  generateInterviewQuestions,
  saveToHistory,
  generateId,
  initializeSkillConfidenceMap,
  generateCompanyIntel,
  generateRoundMapping,
} from '@/lib/analysis'
import { AnalysisEntry } from '@/lib/types'

export default function AnalyzePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [jdText, setJdText] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault()

    // 1. Basic Validation
    if (!jdText.trim()) {
      toast({
        title: "Job Description is required",
        description: "Please paste the job description to proceed.",
        variant: "destructive"
      })
      return
    }

    // 2. Length Warning
    if (jdText.length < 200) {
      toast({
        title: "Short Job Description",
        description: "This JD is too short to analyze deeply. Paste full JD for better output.",
        variant: "default", // Calm warning
      })
      // We proceed, but the user is warned.
    }

    setLoading(true)

    try {
      // Extract skills
      const extractedSkills = extractSkills(jdText)
      // categories is not directly stored in the new schema, we derive it or use keys if needed

      // Calculate readiness score
      // Note: we calculate base score here. Final score is dynamic.
      // We need total skills count for base score
      const totalSkills = Object.values(extractedSkills).flat().length
      const baseReadinessScore = calculateBaseReadinessScore(jdText, totalSkills)
      const skillConfidenceMap = initializeSkillConfidenceMap(extractedSkills)
      const finalScore = calculateDynamicFinalScore(baseReadinessScore, skillConfidenceMap)

      // Generate outputs
      const checklist = generateChecklist(extractedSkills)
      const plan = generate7DayPlan(extractedSkills)
      const questions = generateInterviewQuestions(extractedSkills)

      // Generate company intel and round mapping
      const companyIntel = generateCompanyIntel(company, jdText)
      const roundMapping = generateRoundMapping(companyIntel.sizeCategory)

      // Create analysis result with strict schema
      const analysisResult: AnalysisEntry = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        company: company || '', // Allow empty
        role: role || '',       // Allow empty
        jdText,
        extractedSkills,

        baseScore: baseReadinessScore,
        skillConfidenceMap,
        finalScore,

        plan7Days: plan,
        checklist,
        questions,
        roundMapping,
      }

      // Save to history
      saveToHistory(analysisResult)

      // Redirect to results page with the ID
      router.push(`/dashboard/results?id=${analysisResult.id}`)
    } catch (error) {
      console.error('[v0] Analysis error:', error)
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing the job description. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Analyze Job Description</h1>
        <p className="text-muted-foreground">
          Paste your job description to get a personalized preparation plan
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Description Analysis</CardTitle>
          <CardDescription>
            Enter company details and paste the full job description text
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAnalyze} className="space-y-6">
            {/* Company and Role */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Google, Microsoft, Amazon"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Job Title (Optional)
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  className="input-field"
                />
              </div>
            </div>

            {/* JD Text Area */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Job Description (Required)
              </label>
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the complete job description here..."
                rows={10}
                className="input-field resize-none"
              />
              <p className={`text-xs mt-1 ${jdText.length > 0 && jdText.length < 200 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                {jdText.length} characters {jdText.length > 0 && jdText.length < 200 && "(Too short for deep analysis)"}
              </p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={!jdText.trim() || loading}
                className="btn-primary"
              >
                {loading ? 'Analyzing...' : 'Analyze & Get Plan'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setCompany('')
                  setRole('')
                  setJdText('')
                }}
              >
                Clear
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}


