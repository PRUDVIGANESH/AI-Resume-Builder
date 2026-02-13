import { ResumeProfile } from '@/types/resume'
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react'

export function ModernTemplate({ data }: { data: ResumeProfile }) {
    const { personalInfo, summary, education, experience, projects, skills } = data

    return (
        <div className="bg-white text-slate-900 p-12 min-h-[297mm] shadow-lg mx-auto w-full max-w-[210mm] font-sans">
            {/* Header */}
            <header className="border-b-[3px] pb-6 mb-8 flex justify-between items-end" style={{ borderColor: data.themeColor || '#0f76de' }}>
                <div>
                    <h1 className="text-5xl font-extrabold tracking-tight mb-2" style={{ color: data.themeColor || '#0f76de' }}>{personalInfo.fullName || 'Your Name'}</h1>
                    <p className="text-lg text-slate-600 font-medium tracking-wide">Professional Title / Role</p>
                </div>
                <div className="text-right text-sm font-medium text-slate-600 space-y-1">
                    {personalInfo.email && <div>{personalInfo.email}</div>}
                    {personalInfo.phone && <div>{personalInfo.phone}</div>}
                    {personalInfo.location && <div>{personalInfo.location}</div>}
                    {personalInfo.website && <div>{personalInfo.website}</div>}
                </div>
            </header>

            {/* Summary */}
            {summary && (
                <section className="mb-10">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Profile</h2>
                    <p className="text-sm leading-relaxed text-slate-800 font-medium">{summary}</p>
                </section>
            )}

            {/* Skills - Top for Modern */}
            {/* Skills - Categorized for Modern */}
            <section className="mb-10">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Skills</h2>
                <div className="space-y-3">
                    {skills.technical && skills.technical.length > 0 && (
                        <div className="flex flex-wrap gap-2 text-sm">
                            <span className="text-slate-500 font-bold text-xs uppercase self-center mr-2">Technical:</span>
                            {skills.technical.map((skill, i) => (
                                <span key={i} className="px-3 py-1 rounded text-white font-semibold" style={{ backgroundColor: data.themeColor || '#0f76de' }}>{skill}</span>
                            ))}
                        </div>
                    )}
                    {skills.tools && skills.tools.length > 0 && (
                        <div className="flex flex-wrap gap-2 text-sm">
                            <span className="text-slate-500 font-bold text-xs uppercase self-center mr-2">Tools:</span>
                            {skills.tools.map((skill, i) => (
                                <span key={i} className="bg-slate-50 px-3 py-1 rounded text-slate-600 font-medium">{skill}</span>
                            ))}
                        </div>
                    )}
                    {skills.soft && skills.soft.length > 0 && (
                        <div className="flex flex-wrap gap-2 text-sm">
                            <span className="text-slate-500 font-bold text-xs uppercase self-center mr-2">Soft:</span>
                            {skills.soft.map((skill, i) => (
                                <span key={i} className="bg-slate-50 px-3 py-1 rounded text-slate-700 font-medium">{skill}</span>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Experience */}
            {experience.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Work Experience</h2>
                    <div className="space-y-8">
                        {experience.map(exp => (
                            <div key={exp.id} className="relative pl-6 border-l-2 border-slate-200">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg text-slate-900">{exp.company}</h3>
                                    <span className="text-xs font-bold text-slate-500 uppercase">{exp.startDate} — {exp.endDate}</span>
                                </div>
                                <div className="text-sm font-bold text-slate-700 mb-3">{exp.position}</div>
                                <div className="text-sm text-slate-600 space-y-2 leading-relaxed">
                                    {exp.description?.split('\n').filter(Boolean).map((line, i) => (
                                        <p key={i}>{line}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects.length > 0 && (
                <section className="mb-10">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Projects</h2>
                    <div className="grid gap-6">
                        {projects.map(proj => (
                            <div key={proj.id}>
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-bold text-base text-slate-900">{proj.name}</h3>
                                    <div className="flex gap-2">
                                        {proj.liveUrl && (
                                            <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">
                                                Live Demo
                                            </a>
                                        )}
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-slate-500 hover:underline">
                                                Code
                                            </a>
                                        )}
                                        {/* Legacy Link Fallback */}
                                        {!proj.liveUrl && !proj.githubUrl && proj.link && (
                                            <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline">
                                                Link
                                            </a>
                                        )}
                                    </div>
                                </div>
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mb-2">
                                        {proj.technologies.map((tech, i) => (
                                            <span key={i} className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <p className="text-sm text-slate-600 leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Education</h2>
                    <div className="space-y-4">
                        {education.map(edu => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-base text-slate-900">{edu.school}</h3>
                                    <span className="text-xs font-bold text-slate-500">{edu.startDate} — {edu.endDate}</span>
                                </div>
                                <div className="text-sm font-medium text-slate-700">{edu.degree}</div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}
