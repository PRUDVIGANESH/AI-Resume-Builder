const ACTION_VERBS = [
    'Built', 'Developed', 'Designed', 'Implemented', 'Led', 'Improved', 'Created',
    'Optimized', 'Automated', 'Managed', 'Architected', 'Engineered', 'Launched',
    'Spearheaded', 'Directed', 'Supervised', 'Coordinated', 'Executed', 'Established',
    'Formulated', 'Initiated', 'Refined', 'Transformed', 'Upgraded', 'Revamped'
]

const NUMERIC_PATTERN = /\d+%|\d+k|\$\d+|\d+x|\d+\s*years|\d+\s*users|\d+\s*customers/i

export function checkBullet(text: string): string | null {
    if (!text || text.length < 10) return null

    // Check 1: Action Verb
    const firstWord = text.trim().split(' ')[0]
    // Remove punctuation from first word
    const cleanFirstWord = firstWord.replace(/[^a-zA-Z]/g, '')

    // Case insensitive check
    const hasActionVerb = ACTION_VERBS.some(v => v.toLowerCase() === cleanFirstWord.toLowerCase())
    if (!hasActionVerb) {
        return "Start with a strong action verb."
    }

    // Check 2: Measurable Impact
    // Check if text contains a digit
    const hasNumber = /\d/.test(text)
    if (!hasNumber) {
        return "Add measurable impact (numbers)."
    }

    return null
}
