import { RotateCcw } from 'lucide-react'

interface AtsCircleProps {
    score: number
    suggestions: string[]
}

export function AtsCircle({ score, suggestions }: AtsCircleProps) {
    // Determine color
    let colorClass = 'text-rose-500'
    let strokeClass = 'stroke-rose-500'
    let label = 'Needs Work'
    let bgClass = 'bg-rose-50'

    if (score > 70) {
        colorClass = 'text-emerald-500'
        strokeClass = 'stroke-emerald-500'
        label = 'Strong Resume'
        bgClass = 'bg-emerald-50'
    } else if (score > 40) {
        colorClass = 'text-amber-500'
        strokeClass = 'stroke-amber-500'
        label = 'Getting There'
        bgClass = 'bg-amber-50'
    }

    // SVG Circle Props
    const radius = 40
    const circumference = 2 * Math.PI * radius
    const progress = (100 - score) / 100 * circumference

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6 font-sans print:hidden">
            <div className="flex items-center gap-6">
                {/* Circular Progress */}
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                        {/* Background Circle */}
                        <circle
                            cx="48"
                            cy="48"
                            r={radius}
                            className="stroke-slate-100"
                            strokeWidth="8"
                            fill="transparent"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="48"
                            cy="48"
                            r={radius}
                            className={`${strokeClass} transition-all duration-1000 ease-out`}
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={progress}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700">
                        <span className={`text-2xl font-bold ${colorClass}`}>{score}</span>
                        <span className="text-[10px] uppercase font-bold text-slate-400">ATS Score</span>
                    </div>
                </div>

                {/* Text Content */}
                <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className={`font-bold text-lg ${colorClass}`}>{label}</h3>
                            <p className="text-xs text-slate-500">Based on common applicant tracking system criteria.</p>
                        </div>
                    </div>

                    {/* Suggestions */}
                    {suggestions.length > 0 ? (
                        <div className="mt-3 space-y-1">
                            <p className="text-xs font-bold text-slate-700 uppercase mb-1">Improvement Suggestions:</p>
                            {suggestions.slice(0, 3).map((s, i) => (
                                <p key={i} className="text-xs text-slate-600 flex items-start gap-1">
                                    <span className="text-amber-500 mt-px">•</span> {s}
                                </p>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-2 text-sm text-emerald-600 font-medium">
                            Great job! Your resume hits all key metrics.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
