'use client'

import { useState, useEffect } from 'react'
import { ResumeProfile, INITIAL_RESUME_STATE } from '@/types/resume'

// Updated to match requirement
const STORAGE_KEY = 'resumeBuilderData'

export function useResume() {
    const [resume, setResume] = useState<ResumeProfile>(INITIAL_RESUME_STATE)
    const [isLoaded, setIsLoaded] = useState(false)

    // Load from storage on mount
    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            try {
                const parsed = JSON.parse(stored)

                // DATA MIGRATION LOGIC

                // 1. Migrate Skills from array to object
                if (Array.isArray(parsed.skills)) {
                    parsed.skills = {
                        technical: parsed.skills, // Put valid old skills here
                        soft: [],
                        tools: []
                    }
                }

                // 2. Migrate Projects technologies (string -> array)
                if (parsed.projects && parsed.projects.length > 0) {
                    parsed.projects = parsed.projects.map((p: any) => ({
                        ...p,
                        technologies: Array.isArray(p.technologies)
                            ? p.technologies
                            : (p.technologies ? p.technologies.split(',').map((t: string) => t.trim()) : []),
                        // Ensure optional fields exist
                        liveUrl: p.liveUrl || p.link || '',
                        githubUrl: p.githubUrl || ''
                    }))
                }

                // Ensure template exists
                if (!parsed.template) parsed.template = 'modern'

                // 3. Ensure themeColor exists
                if (!parsed.themeColor) parsed.themeColor = '#0f76de'

                setResume(parsed)
            } catch (e) {
                console.error('Failed to parse resume data', e)
            }
        }
        setIsLoaded(true)
    }, [])

    // Save to storage on change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(resume))
        }
    }, [resume, isLoaded])

    const setTemplate = (template: ResumeProfile['template']) => {
        setResume(prev => ({ ...prev, template }))
    }

    const setThemeColor = (color: string) => {
        setResume(prev => ({ ...prev, themeColor: color }))
    }

    const updatePersonalInfo = (field: keyof ResumeProfile['personalInfo'], value: string) => {
        setResume(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value }
        }))
    }

    const updateSummary = (value: string) => {
        setResume(prev => ({ ...prev, summary: value }))
    }

    // New Skills Update Methods
    const updateSkillCategory = (category: keyof ResumeProfile['skills'], skills: string[]) => {
        setResume(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: skills
            }
        }))
    }

    const setAllSkills = (skills: ResumeProfile['skills']) => {
        setResume(prev => ({ ...prev, skills }))
    }

    // Legacy support wrapper (optional, or just remove)
    const updateSkills = (value: string) => {
        // Did not implement legacy updateSkills as UI will change
    }

    const addEducation = () => {
        setResume(prev => ({
            ...prev,
            education: [
                ...prev.education,
                { id: crypto.randomUUID(), school: 'New School', degree: 'Degree', startDate: '', endDate: '', description: '' }
            ]
        }))
    }

    const removeEducation = (id: string) => {
        setResume(prev => ({
            ...prev,
            education: prev.education.filter(e => e.id !== id)
        }))
    }

    const updateEducation = (id: string, field: string, value: string) => {
        setResume(prev => ({
            ...prev,
            education: prev.education.map(e => e.id === id ? { ...e, [field]: value } : e)
        }))
    }

    const addExperience = () => {
        setResume(prev => ({
            ...prev,
            experience: [
                ...prev.experience,
                { id: crypto.randomUUID(), company: 'New Company', position: 'Role', startDate: '', endDate: '', description: '' }
            ]
        }))
    }

    const removeExperience = (id: string) => {
        setResume(prev => ({
            ...prev,
            experience: prev.experience.filter(e => e.id !== id)
        }))
    }

    const updateExperience = (id: string, field: string, value: string) => {
        setResume(prev => ({
            ...prev,
            experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e)
        }))
    }

    const addProject = () => {
        setResume(prev => ({
            ...prev,
            projects: [
                ...prev.projects,
                {
                    id: crypto.randomUUID(),
                    name: 'Project Name',
                    description: 'Description',
                    technologies: [],
                    liveUrl: '',
                    githubUrl: ''
                }
            ]
        }))
    }

    const removeProject = (id: string) => {
        setResume(prev => ({
            ...prev,
            projects: prev.projects.filter(p => p.id !== id)
        }))
    }

    const updateProject = (id: string, field: string, value: any) => {
        setResume(prev => ({
            ...prev,
            projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
        }))
    }

    const loadSampleData = () => {
        setResume({
            template: 'modern',
            themeColor: '#0f76de',
            personalInfo: {
                fullName: 'Alex Johnson',
                email: 'alex.j@example.com',
                phone: '+1 (555) 0123',
                location: 'San Francisco, CA',
                website: 'github.com/alexj',
            },
            summary: 'Senior Full Stack Developer with 5 years of experience building scalable web applications. Passionate about clean code, performance optimization, and developer experience. Achieved 25% performance boost in production apps.',
            education: [
                {
                    id: '1',
                    school: 'University of Tech',
                    degree: 'B.S. Computer Science',
                    startDate: '2015',
                    endDate: '2019',
                    description: 'Graduated with Honors. Focus on Distributed Systems.',
                }
            ],
            experience: [
                {
                    id: '1',
                    company: 'TechFlow Inc.',
                    position: 'Senior Developer',
                    startDate: '2021',
                    endDate: 'Present',
                    description: 'Led the migration of the legacy monolith to microservices. Improved API latency by 40%. Mentored 3 junior developers.',
                },
                {
                    id: '2',
                    company: 'StartUp verify',
                    position: 'Frontend Engineer',
                    startDate: '2019',
                    endDate: '2021',
                    description: 'Built the MVP using React and Node.js. Implemented real-time collaboration features using WebSockets.',
                }
            ],
            projects: [
                {
                    id: '1',
                    name: 'AI Resume Builder',
                    description: 'A smart resume builder that uses AI to optimize content.',
                    technologies: ['Next.js', 'OpenAI', 'Tailwind CSS'],
                    liveUrl: 'https://resume.ai',
                    githubUrl: 'github.com/alexj/resume-builder'
                },
                {
                    id: '2',
                    name: 'E-commerce Platform',
                    description: 'A scalable platform handling 10k users.',
                    technologies: ['React', 'Node.js', 'MongoDB'],
                    liveUrl: 'https://shop.com',
                    githubUrl: 'github.com/alexj/ecom'
                }
            ],
            skills: {
                technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL'],
                soft: ['Leadership', 'Mentoring', 'Communication'],
                tools: ['Docker', 'AWS', 'Git', 'Linux']
            }
        })
    }

    return {
        resume,
        isLoaded,
        actions: {
            setTemplate,
            setThemeColor,
            updatePersonalInfo,
            updateSummary,
            updateSkillCategory,
            setAllSkills,
            addEducation,
            removeEducation,
            updateEducation,
            addExperience,
            removeExperience,
            updateExperience,
            addProject,
            removeProject,
            updateProject,
            loadSampleData
        }
    }
}
