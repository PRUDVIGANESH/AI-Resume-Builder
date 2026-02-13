import {
  AnalysisEntry,
  ChecklistItem,
  CompanyIntel,
  ExtractedSkills,
  PlanDay,
  RoundMappingItem,
} from './types'

// Skill categories for detection
export const skillKeywords = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'System Design', 'Algorithms', 'Data Structures'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Ruby', 'Rust', 'PHP'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Vue', 'Angular'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'NoSQL', 'Cassandra', 'Kafka', 'Spark', 'Hadoop'],
  cloud: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'DevOps', 'Terraform', 'Jenkins'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Chai'],
}

// Default "other" skills if specific extraction fails completely
const DEFAULT_OTHER_SKILLS = [
  "Communication",
  "Problem solving",
  "Basic coding",
  "Projects"
]

export function extractSkills(jdText: string): ExtractedSkills {
  const textLower = jdText.toLowerCase()
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: []
  }

  let totalSkillsFound = 0

  Object.entries(skillKeywords).forEach(([category, keywords]) => {
    const found = keywords.filter((keyword) =>
      textLower.includes(keyword.toLowerCase())
    )
    if (found.length > 0) {
      extracted[category as keyof ExtractedSkills] = found
      totalSkillsFound += found.length
    }
  })

  // If no skills detected at all, populate 'other'
  if (totalSkillsFound === 0) {
    extracted.other = [...DEFAULT_OTHER_SKILLS]
  }

  return extracted
}

export function calculateBaseReadinessScore(
  jdText: string,
  totalSkills: number
): number {
  let score = 35 // Baseline

  // +2 per skill (capped at 40)
  score += Math.min(totalSkills * 2, 40)

  // +10 for substantial JD
  if (jdText.length > 500) score += 10
  if (jdText.length > 1000) score += 5

  // +10 buffer/random variance for "AI feel" (optional, but requested implicitly by "baseScore computed only on analyze")
  // Actually, let's keep it deterministic for now but based on content

  return Math.min(score, 90) // Cap base score at 90 (need user input to get higher via confidence)
}

export function generateChecklist(
  extracted: ExtractedSkills
): ChecklistItem[] {
  const checklist: ChecklistItem[] = []

  // Round 1: Aptitude & Basics (Always present)
  checklist.push({
    roundTitle: 'Round 1: Aptitude & Basics',
    items: [
      'Quantitative aptitude (Time & Work, profit/loss)',
      'Logical reasoning & puzzles',
      'English verbal ability',
      'Resume walkthrough preparation',
      'Basic behavioral questions (Tell me about yourself)'
    ]
  })

  // Round 2: Technical (Context aware)
  const techItems = []
  if (extracted.coreCS.length > 0) techItems.push('Review Core CS concepts (OS, DBMS, CN)')
  if (extracted.coreCS.includes('DSA') || extracted.languages.length > 0) techItems.push('Practice array/string/linked-list problems')
  if (extracted.web.length > 0) techItems.push('Frontend/Backend system design basics')
  if (extracted.data.length > 0) techItems.push('SQL queries & normalization')

  if (techItems.length === 0) {
    techItems.push('Basic coding problems', 'Project discussion') // Fallback
  }

  checklist.push({
    roundTitle: 'Round 2: Technical/Coding',
    items: techItems
  })

  // Round 3: Advanced/Project
  const advItems = []
  advItems.push('Deep dive into resume projects')
  if (extracted.cloud.length > 0) advItems.push('Discuss deployment & cloud architecture')
  if (extracted.testing.length > 0) advItems.push('QA methodologies & test cases')

  checklist.push({
    roundTitle: 'Round 3: Advanced Technical',
    items: advItems.length > 0 ? advItems : ['System design discussion', 'Code quality & optimization']
  })

  // Round 4: HR
  checklist.push({
    roundTitle: 'Round 4: Managerial/HR',
    items: [
      'Salary negotiation strategy',
      'Company culture fit alignment',
      'Career goals discussion',
      'Questions to ask the interviewer'
    ]
  })

  return checklist
}

export function generate7DayPlan(
  extracted: ExtractedSkills
): PlanDay[] {
  const plan: PlanDay[] = []

  // Day 1: Foundations
  plan.push({
    day: 'Day 1',
    focus: 'Core Foundations & Aptitude',
    tasks: [
      'Practice 20 aptitude questions',
      'Review OS/DBMS basics',
      'Refine resume summary'
    ]
  })

  // Day 2-3: Coding/DSA or Domain
  const dsaFocus = extracted.coreCS.includes('DSA')
  plan.push({
    day: 'Day 2',
    focus: dsaFocus ? 'Data Structures (Arrays/Strings)' : 'Coding Fundamentals',
    tasks: dsaFocus
      ? ['Solve 5 Array problems', 'Solve 5 String problems', 'Review Time Complexity']
      : ['Practice basic logic building', 'Write code for 3 simple algorithms', 'Review language syntax']
  })

  plan.push({
    day: 'Day 3',
    focus: dsaFocus ? 'Algorithms & Logic' : 'Problem Solving',
    tasks: dsaFocus
      ? ['Practice Searching/Sorting', 'Solve 2 DP/Recursion problems', 'Mock contest (1 hr)']
      : ['Solve 5 logic puzzles', 'Implement a mini-feature', 'Code review a peer\'s code']
  })

  // Day 4: Domain Specific
  const isWeb = extracted.web.length > 0
  const isData = extracted.data.length > 0

  plan.push({
    day: 'Day 4',
    focus: isWeb ? 'Web Technologies' : (isData ? 'Database & Data' : 'Project Deep Dive'),
    tasks: isWeb
      ? ['Review React/Node concepts', 'Build a small compoment', 'API design practice']
      : (isData ? ['Write complex SQL queries', 'Database schema design', 'Data normalization'] : ['Document project architecture', 'Prepare project challenges answers', 'Refactor a code module'])
  })

  // Day 5: System Design / Advanced
  plan.push({
    day: 'Day 5',
    focus: 'System Design & Architecture',
    tasks: [
      'High-level design of a past project',
      'Scalability and performance discussion',
      extracted.cloud.length > 0 ? 'Cloud services review (AWS/Azure)' : 'Best coding practices review'
    ]
  })

  // Day 6: Mock Interviews
  plan.push({
    day: 'Day 6',
    focus: 'Mock Interviews & soft Skills',
    tasks: [
      'Conduct 1 peer mock interview',
      'Record answers to behavioral questions',
      'Review "Star" technique'
    ]
  })

  // Day 7: Final Polish
  plan.push({
    day: 'Day 7',
    focus: 'Final Revision & Confidence',
    tasks: [
      'Review weak topics from mock interview',
      'Read company latest news',
      'Relax and sleep well'
    ]
  })

  return plan
}

export function generateInterviewQuestions(
  extracted: ExtractedSkills
): string[] {
  const questions: string[] = []

  if (extracted.coreCS.includes('DSA')) {
    questions.push('Explain the difference between Quick Sort and Merge Sort.')
    questions.push('How do you detect a cycle in a linked list?')
  }

  if (extracted.web.length > 0) {
    questions.push('What is the difference between client-side and server-side rendering.')
    questions.push('Explain CORS and how to handle it.')
  }

  if (extracted.data.length > 0) {
    questions.push('Explain ACID properties in databases.')
    questions.push('Write a SQL query to find the second highest salary.')
  }

  if (extracted.cloud.length > 0) {
    questions.push('What is Docker and how is it different from a VM?')
  }

  // Fill remaining with behavioral/generic
  const generic = [
    'Tell me about a challenging bug you fixed.',
    'Where do you see yourself in 5 years?',
    'Why do you want to join this company?',
    'Describe a conflict you had with a team member.',
    'What is your greatest strength and weakness?',
    'Explain a project you are most proud of.',
    'How do you handle tight deadlines?'
  ]

  let i = 0
  while (questions.length < 10 && i < generic.length) {
    questions.push(generic[i++])
  }

  return questions
}

export function generateRoundMapping(
  companySize: 'Startup' | 'Mid-size' | 'Enterprise'
): RoundMappingItem[] {
  if (companySize === 'Enterprise') {
    return [
      { roundTitle: 'Online Assessment', focusAreas: ['DSA', 'Aptitude', 'Core CS'], whyItMatters: 'Filters thousands of candidates; speed and accuracy are key.' },
      { roundTitle: 'DS & Algo Round', focusAreas: ['Trees', 'Graphs', 'DP'], whyItMatters: 'Tests raw problem solving and coding efficiency.' },
      { roundTitle: 'System Design', focusAreas: ['HLD', 'LLD', 'Scalability'], whyItMatters: 'Evaluates ability to build complex, scalable systems.' },
      { roundTitle: 'Hiring Manager', focusAreas: ['Culture', 'Leadership', 'Values'], whyItMatters: 'Ensures long-term fit within the organization.' }
    ]
  } else if (companySize === 'Mid-size') {
    return [
      { roundTitle: 'Technical Screen', focusAreas: ['Coding', 'Basic CS'], whyItMatters: 'Validates resume claims and basic competence.' },
      { roundTitle: 'Machine Coding', focusAreas: ['Clean Code', 'Functionality', 'Speed'], whyItMatters: 'Tests ability to convert requirements into working code.' },
      { roundTitle: 'Culture Fit', focusAreas: ['Ownership', 'Collaboration'], whyItMatters: 'Team dynamics are crucial in mid-size teams.' }
    ]
  } else {
    // Startup
    return [
      { roundTitle: 'Founder/CTO Chat', focusAreas: ['Passion', 'Vision', 'Tech Breadth'], whyItMatters: 'Startups need generalists who care about the product.' },
      { roundTitle: 'Practical Task', focusAreas: ['Build a Feature', 'Bug Fix'], whyItMatters: 'Proof of work is more important than theoretical knowledge.' },
    ]
  }
}

export function generateCompanyIntel(
  companyName: string,
  jdText: string
): CompanyIntel {
  // Simple heuristic
  const nameLower = companyName.toLowerCase()
  const jdLower = jdText.toLowerCase()

  let size: 'Startup' | 'Mid-size' | 'Enterprise' = 'Startup'
  if (['google', 'amazon', 'microsoft', 'meta', 'netflix', 'apple', 'tcs', 'infosys'].some(c => nameLower.includes(c))) {
    size = 'Enterprise'
  } else if (jdLower.includes('matrix') || jdLower.includes('scale') || jdLower.length > 2000) {
    size = 'Mid-size'
  }

  let industry = 'Technology'
  if (jdLower.includes('fintech') || jdLower.includes('bank')) industry = 'FinTech'
  else if (jdLower.includes('health')) industry = 'HealthTech'
  else if (jdLower.includes('shop') || jdLower.includes('e-commerce')) industry = 'E-Commerce'

  return {
    name: companyName || 'Target Company',
    industry,
    sizeCategory: size,
    hiringFocus: size === 'Enterprise' ? 'DSA & System Design' : 'Practical Skills & Building'
  }
}

export function initializeSkillConfidenceMap(
  extracted: ExtractedSkills
): Record<string, 'know' | 'practice'> {
  const map: Record<string, 'know' | 'practice'> = {}

  Object.values(extracted).flat().forEach(skill => {
    map[skill] = 'practice' // Default
  })

  return map
}

export function calculateDynamicFinalScore(
  baseScore: number,
  skillConfidenceMap: Record<string, 'know' | 'practice'>
): number {
  let score = baseScore

  Object.values(skillConfidenceMap).forEach(status => {
    if (status === 'know') score += 2
    if (status === 'practice') score -= 1 // Penalize slightly for needing practice to encourage learning
  })

  return Math.max(0, Math.min(score, 100))
}

// History Management
export function getHistory(): AnalysisEntry[] {
  if (typeof window === 'undefined') return []

  const stored = localStorage.getItem('placementHistory')
  if (!stored) return []

  try {
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []

    // Basic validation to filter out corrupt/old entries
    return parsed.filter(item =>
      item &&
      typeof item.id === 'string' &&
      typeof item.finalScore === 'number' &&
      item.plan7Days // Check for new field existence
    )
  } catch (e) {
    console.error("Failed to parse history", e)
    return []
  }
}

export function saveToHistory(entry: AnalysisEntry): void {
  if (typeof window === 'undefined') return

  const history = getHistory()
  // Check if exists, update if so
  const index = history.findIndex(h => h.id === entry.id)
  if (index >= 0) {
    history[index] = entry
  } else {
    history.unshift(entry) // Add to top
  }

  localStorage.setItem('placementHistory', JSON.stringify(history))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 5)
}

export function updateHistoryWithChanges(
  analysis: AnalysisEntry
): void {
  if (typeof window === 'undefined') return

  const history = getHistory()
  const index = history.findIndex((item) => item.id === analysis.id)
  if (index !== -1) {
    history[index] = analysis
    localStorage.setItem('placementHistory', JSON.stringify(history))
  }
}
