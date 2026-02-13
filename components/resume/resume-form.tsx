import { useState } from 'react'
import { ResumeProfile } from '@/types/resume'
import { Plus, Trash2, Lightbulb, Loader2, Github, Globe } from 'lucide-react'
import { checkBullet } from '@/lib/guidance'
import { TagInput } from '@/components/ui/tag-input'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

interface ResumeFormProps {
    resume: ResumeProfile
    actions: any
}

function GuidanceMessage({ text }: { text: string }) {
    if (!text) return null
    const lines = text.split('\n').filter(Boolean)
    if (lines.length === 0) return null
    const suggestion = checkBullet(lines[0])
    if (!suggestion) return null

    return (
        <div className="flex items-center gap-2 mt-2 text-xs text-amber-600 bg-amber-50/50 p-2 rounded">
            <Lightbulb className="w-3 h-3 shrink-0" />
            <span>{suggestion}</span>
        </div>
    )
}

export function ResumeForm({ resume, actions }: ResumeFormProps) {
    const [isSuggesting, setIsSuggesting] = useState(false)

    const handleSuggestSkills = () => {
        setIsSuggesting(true)
        setTimeout(() => {
            actions.updateSkillCategory('technical', [...new Set([...resume.skills.technical, 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'])])
            actions.updateSkillCategory('soft', [...new Set([...resume.skills.soft, 'Team Leadership', 'Problem Solving'])])
            actions.updateSkillCategory('tools', [...new Set([...resume.skills.tools, 'Git', 'Docker', 'AWS'])])
            setIsSuggesting(false)
        }, 1000)
    }

    return (
        <div className="space-y-8 pb-20">

            {/* Template Selection */}
            <section className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl font-bold text-calm mb-4">Select Template</h3>
                <div className="grid grid-cols-3 gap-4">
                    {['classic', 'modern', 'minimal'].map((t) => (
                        <button
                            key={t}
                            onClick={() => actions.setTemplate(t)}
                            className={`px-4 py-3 rounded-lg border text-sm font-bold capitalize transition-all ${resume.template === t
                                ? 'bg-primary text-white border-primary ring-2 ring-primary/20'
                                : 'bg-secondary text-calm border-border hover:border-primary/50'
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </section>

            {/* 1. Personal Info */}
            <section className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl font-bold text-calm mb-4">Personal Information</h3>
                <div className="grid gap-4">
                    <div>
                        <label className="text-sm font-medium text-muted-calm">Full Name</label>
                        <input
                            type="text"
                            value={resume.personalInfo.fullName}
                            onChange={e => actions.updatePersonalInfo('fullName', e.target.value)}
                            className="w-full mt-1 bg-secondary border border-border rounded px-3 py-2 text-calm"
                            placeholder="e.g. Jane Doe"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-muted-calm">Email</label>
                            <input
                                type="email"
                                value={resume.personalInfo.email}
                                onChange={e => actions.updatePersonalInfo('email', e.target.value)}
                                className="w-full mt-1 bg-secondary border border-border rounded px-3 py-2 text-calm"
                                placeholder="jane@example.com"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-calm">Phone</label>
                            <input
                                type="tel"
                                value={resume.personalInfo.phone}
                                onChange={e => actions.updatePersonalInfo('phone', e.target.value)}
                                className="w-full mt-1 bg-secondary border border-border rounded px-3 py-2 text-calm"
                                placeholder="+1 555 000 0000"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-muted-calm">Location</label>
                            <input
                                type="text"
                                value={resume.personalInfo.location}
                                onChange={e => actions.updatePersonalInfo('location', e.target.value)}
                                className="w-full mt-1 bg-secondary border border-border rounded px-3 py-2 text-calm"
                                placeholder="City, Country"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-muted-calm">Website / LinkedIn</label>
                            <input
                                type="text"
                                value={resume.personalInfo.website}
                                onChange={e => actions.updatePersonalInfo('website', e.target.value)}
                                className="w-full mt-1 bg-secondary border border-border rounded px-3 py-2 text-calm"
                                placeholder="linkedin.com/in/jane"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Summary */}
            <section className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl font-bold text-calm mb-4">Professional Summary</h3>
                <textarea
                    value={resume.summary}
                    onChange={e => actions.updateSummary(e.target.value)}
                    rows={4}
                    className="w-full bg-secondary border border-border rounded px-3 py-2 text-calm resize-y"
                    placeholder="Briefly describe your professional background and key achievements..."
                />
            </section>

            {/* 3. Skills */}
            <section className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl font-bold text-calm">Skills</h3>
                    <button
                        onClick={handleSuggestSkills}
                        disabled={isSuggesting}
                        className="text-sm flex items-center gap-2 text-primary hover:text-primary/80 disabled:opacity-50"
                    >
                        {isSuggesting ? <Loader2 className="w-4 h-4 animate-spin" /> : '✨'}
                        Suggest Skills
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm font-medium text-muted-calm">Technical Skills</label>
                            <span className="text-xs text-muted-foreground">({resume.skills.technical.length})</span>
                        </div>
                        <TagInput
                            tags={resume.skills.technical}
                            onTagsChange={tags => actions.updateSkillCategory('technical', tags)}
                            placeholder="Type & Enter (e.g. React)"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm font-medium text-muted-calm">Soft Skills</label>
                            <span className="text-xs text-muted-foreground">({resume.skills.soft.length})</span>
                        </div>
                        <TagInput
                            tags={resume.skills.soft}
                            onTagsChange={tags => actions.updateSkillCategory('soft', tags)}
                            placeholder="Type & Enter (e.g. Leadership)"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm font-medium text-muted-calm">Tools & Technologies</label>
                            <span className="text-xs text-muted-foreground">({resume.skills.tools.length})</span>
                        </div>
                        <TagInput
                            tags={resume.skills.tools}
                            onTagsChange={tags => actions.updateSkillCategory('tools', tags)}
                            placeholder="Type & Enter (e.g. Git)"
                        />
                    </div>
                </div>
            </section>

            {/* 4. Experience */}
            <section className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl font-bold text-calm">Experience</h3>
                    <button onClick={actions.addExperience} className="text-sm flex items-center gap-1 text-primary hover:text-primary/80">
                        <Plus className="w-4 h-4" /> Add
                    </button>
                </div>
                <div className="space-y-6">
                    {resume.experience.map((exp: any) => (
                        <div key={exp.id} className="p-4 bg-secondary/30 rounded border border-border relative group">
                            <button
                                onClick={() => actions.removeExperience(exp.id)}
                                className="absolute top-4 right-4 text-muted-calm hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="grid gap-3">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        value={exp.company}
                                        onChange={e => actions.updateExperience(exp.id, 'company', e.target.value)}
                                        placeholder="Company Name"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 font-bold"
                                    />
                                    <input
                                        value={exp.position}
                                        onChange={e => actions.updateExperience(exp.id, 'position', e.target.value)}
                                        placeholder="Position Title"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        value={exp.startDate}
                                        onChange={e => actions.updateExperience(exp.id, 'startDate', e.target.value)}
                                        placeholder="Start Date"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 text-sm text-muted-calm"
                                    />
                                    <input
                                        value={exp.endDate}
                                        onChange={e => actions.updateExperience(exp.id, 'endDate', e.target.value)}
                                        placeholder="End Date"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 text-sm text-muted-calm"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        value={exp.description}
                                        onChange={e => actions.updateExperience(exp.id, 'description', e.target.value)}
                                        placeholder="Description of responsibilities..."
                                        rows={3}
                                        className="w-full bg-secondary/50 border border-border rounded px-2 py-1 text-sm"
                                    />
                                    <GuidanceMessage text={exp.description} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 5. Projects */}
            <section className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl font-bold text-calm">Projects</h3>
                    <button onClick={actions.addProject} className="text-sm flex items-center gap-1 text-primary hover:text-primary/80">
                        <Plus className="w-4 h-4" /> Add
                    </button>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-2">
                    {resume.projects.map((proj: any) => (
                        <AccordionItem key={proj.id} value={proj.id} className="border border-border rounded-lg px-4 bg-secondary/30">
                            <AccordionTrigger className="hover:no-underline py-3">
                                <div className="flex items-center justify-between w-full pr-4">
                                    <span className="font-bold text-calm">{proj.name || 'New Project'}</span>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="pt-2 pb-4 space-y-4">
                                <div className="grid gap-3">
                                    <input
                                        value={proj.name}
                                        onChange={e => actions.updateProject(proj.id, 'name', e.target.value)}
                                        placeholder="Project Title"
                                        className="w-full bg-transparent border-b border-border focus:border-primary focus:outline-none p-2 font-bold"
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 border-b border-border focus-within:border-primary">
                                            <Globe className="w-4 h-4 text-muted-calm" />
                                            <input
                                                value={proj.liveUrl || ''}
                                                onChange={e => actions.updateProject(proj.id, 'liveUrl', e.target.value)}
                                                placeholder="Live URL"
                                                className="w-full bg-transparent border-none focus:outline-none p-2 text-sm"
                                            />
                                        </div>
                                        <div className="flex items-center gap-2 border-b border-border focus-within:border-primary">
                                            <Github className="w-4 h-4 text-muted-calm" />
                                            <input
                                                value={proj.githubUrl || ''}
                                                onChange={e => actions.updateProject(proj.id, 'githubUrl', e.target.value)}
                                                placeholder="GitHub URL"
                                                className="w-full bg-transparent border-none focus:outline-none p-2 text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-xs font-medium text-muted-calm mb-1 block">Tech Stack</label>
                                        <TagInput
                                            tags={Array.isArray(proj.technologies) ? proj.technologies : []}
                                            onTagsChange={tags => actions.updateProject(proj.id, 'technologies', tags)}
                                            placeholder="Add tech (e.g. Next.js)"
                                        />
                                    </div>

                                    <div>
                                        <div className="flex justify-between items-center mb-1">
                                            <label className="text-xs font-medium text-muted-calm">Description</label>
                                            <span className={`text-xs ${proj.description.length > 200 ? 'text-destructive' : 'text-muted-foreground'}`}>
                                                {proj.description.length}/200
                                            </span>
                                        </div>
                                        <textarea
                                            value={proj.description}
                                            onChange={e => actions.updateProject(proj.id, 'description', e.target.value)}
                                            placeholder="Project description (max 200 chars)..."
                                            rows={3}
                                            className="w-full bg-secondary/50 border border-border rounded px-2 py-2 text-sm"
                                        />
                                        <GuidanceMessage text={proj.description} />
                                    </div>

                                    <div className="pt-2 flex justify-end">
                                        <button
                                            onClick={() => actions.removeProject(proj.id)}
                                            className="text-xs text-destructive hover:underline flex items-center gap-1"
                                        >
                                            <Trash2 className="w-3 h-3" /> Remove Project
                                        </button>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>

            {/* 6. Education */}
            <section className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl font-bold text-calm">Education</h3>
                    <button onClick={actions.addEducation} className="text-sm flex items-center gap-1 text-primary hover:text-primary/80">
                        <Plus className="w-4 h-4" /> Add
                    </button>
                </div>
                <div className="space-y-6">
                    {resume.education.map((edu: any) => (
                        <div key={edu.id} className="p-4 bg-secondary/30 rounded border border-border relative group">
                            <button
                                onClick={() => actions.removeEducation(edu.id)}
                                className="absolute top-4 right-4 text-muted-calm hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <div className="grid gap-3">
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        value={edu.school}
                                        onChange={e => actions.updateEducation(edu.id, 'school', e.target.value)}
                                        placeholder="School / University"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 font-bold"
                                    />
                                    <input
                                        value={edu.degree}
                                        onChange={e => actions.updateEducation(edu.id, 'degree', e.target.value)}
                                        placeholder="Degree / Major"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        value={edu.startDate}
                                        onChange={e => actions.updateEducation(edu.id, 'startDate', e.target.value)}
                                        placeholder="Start Date"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 text-sm text-muted-calm"
                                    />
                                    <input
                                        value={edu.endDate}
                                        onChange={e => actions.updateEducation(edu.id, 'endDate', e.target.value)}
                                        placeholder="End Date"
                                        className="bg-transparent border-b border-border focus:border-primary focus:outline-none p-1 text-sm text-muted-calm"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    )
}
