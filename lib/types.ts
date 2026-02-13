export interface ExtractedSkills {
  coreCS: string[]
  languages: string[]
  web: string[]
  data: string[]
  cloud: string[]
  testing: string[]
  other: string[]
}

export interface RoundMappingItem {
  roundTitle: string
  focusAreas: string[]
  whyItMatters: string
}

export interface ChecklistItem {
  roundTitle: string
  items: string[]
}

export interface PlanDay {
  day: string
  focus: string
  tasks: string[]
}

export interface AnalysisEntry {
  id: string
  createdAt: string
  company: string // Allowed to be empty string if not provided
  role: string    // Allowed to be empty string if not provided
  jdText: string
  
  extractedSkills: ExtractedSkills
  
  roundMapping: RoundMappingItem[]
  checklist: ChecklistItem[]
  plan7Days: PlanDay[]
  questions: string[]
  
  baseScore: number
  skillConfidenceMap: Record<string, 'know' | 'practice'>
  finalScore: number
  updatedAt: string
}

export interface CompanyIntel {
  name: string
  industry: string
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'
  hiringFocus: string
}
