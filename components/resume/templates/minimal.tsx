import { ResumeProfile } from '@/types/resume'

export function MinimalTemplate({ data }: { data: ResumeProfile }) {
    const { personalInfo, summary, education, experience, projects, skills } = data

    return (
        <div className="bg-white text-gray-800 p-16 min-h-[297mm] shadow-lg mx-auto w-full max-w-[210mm] font-serif">
            {/* Header - Simple Left Aligned */}
            <header className="mb-12">
                <h1 className="text-3xl font-normal tracking-wide mb-4" style={{ color: data.themeColor || '#000' }}>{personalInfo.fullName || 'Your Name'}</h1>
                <div className="text-xs tracking-widest text-gray-500 uppercase flex flex-wrap gap-4">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </header>

            <div className="grid gap-12">
                {/* Summary */}
                {summary && (
                    <section>
                        <p className="text-sm text-gray-600 leading-loose max-w-2xl">{summary}</p>
                    </section>
                )}

                {/* Experience */}
                {experience.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</h2>
                        <div className="space-y-8">
                            {experience.map(exp => (
                                <div key={exp.id} className="grid grid-cols-[1fr_3fr] gap-8">
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">{exp.company}</div>
                                        <div className="text-xs text-gray-500 mt-1">{exp.startDate} – {exp.endDate}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-gray-800 mb-2">{exp.position}</div>
                                        <div className="text-sm text-gray-600 leading-relaxed space-y-2">
                                            {exp.description?.split('\n').filter(Boolean).map((line, i) => (
                                                <p key={i}>{line}</p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {projects.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Projects</h2>
                        <div className="space-y-6">
                            {projects.map(proj => (
                                <div key={proj.id} className="grid grid-cols-[1fr_3fr] gap-8">
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">{proj.name}</div>
                                        {proj.liveUrl && <div className="text-xs text-gray-400 mt-1 truncate"><a href={proj.liveUrl} target="_blank">Live Demo</a></div>}
                                        {proj.githubUrl && <div className="text-xs text-gray-400 mt-1 truncate"><a href={proj.githubUrl} target="_blank">GitHub</a></div>}
                                    </div>
                                    <div>
                                        {proj.technologies && proj.technologies.length > 0 && (
                                            <div className="text-xs font-mono text-gray-400 mb-2">{proj.technologies.join(', ')}</div>
                                        )}
                                        <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Education</h2>
                        <div className="space-y-4">
                            {education.map(edu => (
                                <div key={edu.id} className="grid grid-cols-[1fr_3fr] gap-8">
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">{edu.school}</div>
                                        <div className="text-xs text-gray-500 mt-1">{edu.startDate} – {edu.endDate}</div>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {edu.degree}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills - Simple Grouped List */}
                <section>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Skills</h2>
                    <div className="text-sm text-gray-600 leading-loose">
                        {[
                            ...(skills.technical || []),
                            ...(skills.tools || []),
                            ...(skills.soft || [])
                        ].join(', ')}
                    </div>
                </section>
            </div>
        </div>
    )
}
