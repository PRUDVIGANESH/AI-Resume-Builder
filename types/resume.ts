export interface ResumeProfile {
    template: 'classic' | 'modern' | 'minimal'
    themeColor: string
    personalInfo: {
        fullName: string
        email: string
        phone: string
        location: string
        website: string
    }
    summary: string
    education: {
        id: string
        school: string
        degree: string
        startDate: string
        endDate: string
        description: string
    }[]
    experience: {
        id: string
        company: string
        position: string
        startDate: string
        endDate: string
        description: string
    }[]
    projects: {
        id: string
        name: string
        description: string
        technologies: string[]
        link?: string // Legacy or primary link
        liveUrl?: string
        githubUrl?: string
    }[]
    skills: {
        technical: string[]
        soft: string[]
        tools: string[]
    }
}

export const INITIAL_RESUME_STATE: ResumeProfile = {
    template: 'modern',
    themeColor: '#0f76de', // Default Teal-ish Blue
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        website: '',
    },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: {
        technical: [],
        soft: [],
        tools: []
    },
}
