import { ResumeProfile } from '@/types/resume'
import { Check } from 'lucide-react'

// Defined colors from user request
const THEME_COLORS = [
    { name: 'Teal', value: '#289d8f' }, // hsl(168, 60%, 40%) approx
    { name: 'Navy', value: '#243c5a' }, // hsl(220, 60%, 35%) approx
    { name: 'Burgundy', value: '#8f2440' }, // hsl(345, 60%, 35%) approx
    { name: 'Forest', value: '#26734d' }, // hsl(150, 50%, 30%) approx
    { name: 'Charcoal', value: '#404040' }, // hsl(0, 0%, 25%) approx
]

interface ThemePickerProps {
    currentTemplate: ResumeProfile['template']
    currentColor: string
    onTemplateChange: (t: ResumeProfile['template']) => void
    onColorChange: (c: string) => void
}

export function ThemePicker({ currentTemplate, currentColor, onTemplateChange, onColorChange }: ThemePickerProps) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-6 font-sans">
            {/* 1. Template Selection */}
            <div className="mb-4">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3 block">Choose Template</label>
                <div className="flex gap-4">
                    {/* Classic */}
                    <button
                        onClick={() => onTemplateChange('classic')}
                        className={`group relative w-[100px] aspect-[210/297] bg-white border-2 rounded hover:shadow-md transition-all ${currentTemplate === 'classic' ? 'border-primary ring-2 ring-primary/20' : 'border-slate-200 hover:border-primary/50'}`}
                    >
                        {/* Mini Sketch of Classic */}
                        <div className="absolute inset-2 flex flex-col gap-1 opacity-50">
                            <div className="h-2 w-full bg-slate-800 rounded-sm mb-1" /> {/* Header */}
                            <div className="h-px w-full bg-slate-300" />
                            <div className="flex-1 flex flex-col gap-1">
                                <div className="h-1 w-1/3 bg-slate-300 rounded-sm" />
                                <div className="h-1 w-full bg-slate-200 rounded-sm" />
                                <div className="h-1 w-full bg-slate-200 rounded-sm" />
                            </div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5">
                            <span className="bg-white text-xs font-bold px-2 py-1 rounded shadow text-slate-700">Classic</span>
                        </div>
                        {currentTemplate === 'classic' && (
                            <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-0.5 shadow-sm">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </button>

                    {/* Modern */}
                    <button
                        onClick={() => onTemplateChange('modern')}
                        className={`group relative w-[100px] aspect-[210/297] bg-white border-2 rounded hover:shadow-md transition-all ${currentTemplate === 'modern' ? 'border-primary ring-2 ring-primary/20' : 'border-slate-200 hover:border-primary/50'}`}
                    >
                        {/* Mini Sketch of Modern */}
                        <div className="absolute inset-2 flex gap-1 opacity-50 h-full">
                            <div className="w-1/3 bg-slate-100 h-full rounded-sm" /> {/* Sidebar */}
                            <div className="flex-1 flex flex-col gap-1 pt-2">
                                <div className="h-2 w-2/3 bg-slate-800 rounded-sm mb-1" />
                                <div className="h-1 w-full bg-slate-200 rounded-sm" />
                                <div className="h-1 w-full bg-slate-200 rounded-sm" />
                                <div className="h-1 w-3/4 bg-slate-200 rounded-sm" />
                            </div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5">
                            <span className="bg-white text-xs font-bold px-2 py-1 rounded shadow text-slate-700">Modern</span>
                        </div>
                        {currentTemplate === 'modern' && (
                            <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-0.5 shadow-sm">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </button>

                    {/* Minimal */}
                    <button
                        onClick={() => onTemplateChange('minimal')}
                        className={`group relative w-[100px] aspect-[210/297] bg-white border-2 rounded hover:shadow-md transition-all ${currentTemplate === 'minimal' ? 'border-primary ring-2 ring-primary/20' : 'border-slate-200 hover:border-primary/50'}`}
                    >
                        {/* Mini Sketch of Minimal */}
                        <div className="absolute inset-2 flex flex-col gap-2 opacity-50">
                            <div className="h-2 w-1/2 bg-slate-800 rounded-sm mb-2" />
                            <div className="flex gap-2">
                                <div className="w-1/4 h-1 bg-slate-300 rounded-sm" />
                                <div className="flex-1 flex flex-col gap-1">
                                    <div className="h-1 w-full bg-slate-200 rounded-sm" />
                                    <div className="h-1 w-full bg-slate-200 rounded-sm" />
                                </div>
                            </div>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/5">
                            <span className="bg-white text-xs font-bold px-2 py-1 rounded shadow text-slate-700">Minimal</span>
                        </div>
                        {currentTemplate === 'minimal' && (
                            <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-0.5 shadow-sm">
                                <Check className="w-3 h-3" />
                            </div>
                        )}
                    </button>
                </div>
            </div>

            {/* 2. Color Selection */}
            <div>
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-3 block">Accent Color</label>
                <div className="flex gap-3">
                    {THEME_COLORS.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => onColorChange(color.value)}
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110 ${currentColor === color.value ? 'border-slate-900 scale-110' : 'border-transparent'}`}
                            title={color.name}
                        >
                            <div
                                className="w-6 h-6 rounded-full shadow-sm"
                                style={{ backgroundColor: color.value }}
                            />
                            {currentColor === color.value && (
                                <Check className="w-3 h-3 text-white absolute" />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}
