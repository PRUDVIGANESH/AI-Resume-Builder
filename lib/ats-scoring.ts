import { ResumeProfile } from '@/types/resume'

export interface AtsScoreResult {
    score: number
    suggestions: string[]
}

export function calculateAtsScore(resume: ResumeProfile): AtsScoreResult {
    let score = 0
    const suggestions: string[] = []

    // 1. Name provided (+10)
    if (resume.personalInfo.fullName) {
        score += 10
    } else {
        suggestions.push('Add your full name (+10)')
    }

    // 2. Email provided (+10)
    if (resume.personalInfo.email) {
        score += 10
    } else {
        suggestions.push('Add your email address (+10)')
    }

    // 3. Summary > 50 chars (+10)
    if (resume.summary && resume.summary.length > 50) {
        score += 10
    } else {
        suggestions.push('Expand summary to > 50 characters (+10)')
    }

    // 4. At least 1 experience entry with bullets (+15)
    // We check if description has content (bullets usually implied by newlines or just content)
    const hasExperience = resume.experience.length > 0 && resume.experience.some(e => e.description.length > 10)
    if (hasExperience) {
        score += 15
    } else {
        suggestions.push('Add at least 1 work experience with details (+15)')
    }

    // 5. At least 1 education entry (+10)
    if (resume.education.length > 0) {
        score += 10
    } else {
        suggestions.push('Add education details (+10)')
    }

    // 6. At least 5 skills added (+10)
    // Count total skills across all categories
    const totalSkills = (resume.skills.technical?.length || 0) + (resume.skills.soft?.length || 0) + (resume.skills.tools?.length || 0)
    if (totalSkills >= 5) {
        score += 10
    } else {
        suggestions.push(`Add more skills (currently ${totalSkills}/5) (+10)`)
    }

    // 7. At least 1 project added (+10)
    if (resume.projects.length >= 1) {
        score += 10
    } else {
        suggestions.push('Add at least 1 project (+10)')
    }

    // 8. Phone provided (+5)
    if (resume.personalInfo.phone) {
        score += 5
    } else {
        suggestions.push('Add phone number (+5)')
    }

    // 9. LinkedIn provided (+5)
    // Check website or individual fields if we had them. Usually in website or projects? 
    // User request says "if LinkedIn provided". We'll check website field or contact info logic.
    // The current personalInfo only has 'website'. We'll check if 'website' contains linkedin or if any project link does.
    // Actually, looking at the modern template, we map personalInfo.website.
    const hasLinkedIn = resume.personalInfo.website?.toLowerCase().includes('linkedin') ||
        resume.personalInfo.website?.toLowerCase().includes('linked.in')
    if (hasLinkedIn) {
        score += 5
    } else {
        suggestions.push('Add LinkedIn profile link (+5)')
    }

    // 10. GitHub provided (+5)
    // Check projects githubUrl OR personal website
    const hasGitHub = resume.personalInfo.website?.toLowerCase().includes('github') ||
        resume.projects.some(p => p.githubUrl?.toLowerCase().includes('github') || p.link?.toLowerCase().includes('github'))
    if (hasGitHub) {
        score += 5
    } else {
        suggestions.push('Add GitHub profile or project links (+5)')
    }

    // 11. Summary contains action verbs (+10)
    const ACTION_VERBS = [
        'built', 'led', 'designed', 'improved', 'developed', 'created', 'managed', 'optimized',
        'architected', 'engineered', 'launched', 'spearheaded', 'directed', 'supervised',
        'coordinated', 'executed', 'established', 'formulated', 'initiated', 'refined',
        'transformed', 'upgraded', 'revamped'
    ]
    const summaryLower = resume.summary.toLowerCase()
    const hasActionVerb = ACTION_VERBS.some(verb => summaryLower.includes(verb))
    if (hasActionVerb) {
        score += 10
    } else {
        suggestions.push('Use strong action verbs in summary (e.g., Built, Led) (+10)')
    }

    return {
        score,
        suggestions
    }
}
