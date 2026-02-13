import { ResumeProfile } from '@/types/resume'
import { calculateAtsScore } from '@/lib/ats-scoring'
import { AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react'

interface AtsScoreProps {
    resume: ResumeProfile
}

export function AtsScore({ resume }: AtsScoreProps) {
    const { score, suggestions } = calculateAtsScore(resume)

    // Calcluate color based on score
    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-emerald-600'
        if (score >= 50) return 'text-amber-500'
        return 'text-rose-500'
    }

    const getProgressColor = (score: number) => {
        if (score >= 80) return 'bg-emerald-500'
        if (score >= 50) return 'bg-amber-500'
        return 'bg-rose-500'
    }

    return (
        <div className="bg-card border border-border rounded-lg p-6 mb-8 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-lg font-bold text-calm">ATS Readiness Score</h3>
                <div className={`text-2xl font-bold ${getScoreColor(score)}`}>
                    {score}/100
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-3 w-full bg-secondary rounded-full overflow-hidden mb-6">
                <div
                    className={`h-full transition-all duration-500 ease-out ${getProgressColor(score)}`}
                    style={{ width: `${score}%` }}
                />
            </div>

            {/* Improvements Panel */}
            <div className="space-y-3">
                {score === 100 ? (
                    <div className="flex items-start gap-2 text-emerald-700 bg-emerald-50 p-3 rounded">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">Your resume is optimized efficiently!</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-bold text-calm mb-2">
                            <TrendingUp className="w-4 h-4" />
                            <span>Top 3 Improvements</span>
                        </div>
                        {suggestions.map((suggestion, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-amber-800 bg-amber-50 p-3 rounded hover:bg-amber-100 transition-colors">
                                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                <p className="text-sm font-medium">{suggestion}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
