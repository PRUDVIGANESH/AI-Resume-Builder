import { ResumeProfile } from '@/types/resume'

export function generatePlainTextResume(resume: ResumeProfile): string {
    const { personalInfo, summary, education, experience, projects, skills } = resume
    const parts: string[] = []

    // 1. Header
    if (personalInfo.fullName) parts.push(personalInfo.fullName.toUpperCase())

    const contactInfo = [
        personalInfo.email,
        personalInfo.phone,
        personalInfo.location,
        personalInfo.website
    ].filter(Boolean).join(' | ')

    if (contactInfo) parts.push(contactInfo)

    parts.push('') // Spacer

    // 2. Summary
    if (summary) {
        parts.push('PROFESSIONAL SUMMARY')
        parts.push('-------------------')
        parts.push(summary)
        parts.push('')
    }

    // 3. Experience
    if (experience.length > 0) {
        parts.push('EXPERIENCE')
        parts.push('----------')
        experience.forEach(exp => {
            parts.push(`${exp.position} at ${exp.company}`)
            parts.push(`${exp.startDate} - ${exp.endDate}`)
            if (exp.description) {
                parts.push(exp.description)
            }
            parts.push('')
        })
    }

    // 4. Projects
    if (projects.length > 0) {
        parts.push('PROJECTS')
        parts.push('--------')
        projects.forEach(proj => {
            let title = proj.name
            if (proj.liveUrl) title += ` (Live: ${proj.liveUrl})`
            if (proj.githubUrl) title += ` (Code: ${proj.githubUrl})`
            // Fallback for legacy link
            if (!proj.liveUrl && !proj.githubUrl && proj.link) title += ` (${proj.link})`

            parts.push(title)
            if (proj.technologies && proj.technologies.length > 0) parts.push(`Tech: ${proj.technologies.join(', ')}`)
            if (proj.description) parts.push(proj.description)
            parts.push('')
        })
    }

    // 5. Education
    if (education.length > 0) {
        parts.push('EDUCATION')
        parts.push('---------')
        education.forEach(edu => {
            parts.push(`${edu.school} - ${edu.degree}`)
            parts.push(`${edu.startDate} - ${edu.endDate}`)
            if (edu.description) parts.push(edu.description)
            parts.push('')
        })
    }

    // 6. Skills
    const skillLines = []
    if (skills.technical && skills.technical.length > 0) skillLines.push(`Technical: ${skills.technical.join(', ')}`)
    if (skills.tools && skills.tools.length > 0) skillLines.push(`Tools: ${skills.tools.join(', ')}`)
    if (skills.soft && skills.soft.length > 0) skillLines.push(`Soft: ${skills.soft.join(', ')}`)

    if (skillLines.length > 0) {
        parts.push('SKILLS')
        parts.push('------')
        parts.push(skillLines.join('\n'))
        parts.push('')
    }

    return parts.join('\n')
}
