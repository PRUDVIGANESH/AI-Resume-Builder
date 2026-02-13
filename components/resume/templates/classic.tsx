import { ResumeProfile } from '@/types/resume'
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react'

export function ClassicTemplate({ data }: { data: ResumeProfile }) {
    const { personalInfo, summary, education, experience, projects, skills } = data

    return (
        <div className="bg-white text-gray-900 p-12 min-h-[297mm] shadow-lg mx-auto w-full max-w-[210mm] font-serif leading-relaxed">
            {/* Header - Centered */}
            <header className="text-center border-b-2 pb-6 mb-8" style={{ borderColor: data.themeColor || '#000' }}>
                <h1 className="text-4xl font-bold uppercase tracking-widest mb-4" style={{ color: data.themeColor || '#000' }}>{personalInfo.fullName || 'YOUR NAME'}</h1>
                <div className="flex flex-wrap justify-center gap-6 text-sm italic text-gray-700">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3" /> {personalInfo.email}
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3" /> {personalInfo.phone}
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3" /> {personalInfo.location}
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-2">
                            <Globe className="w-3 h-3" /> {personalInfo.website}
                        </div>
                    )}
                </div>
            </header>

            {/* Sections */}
            {summary && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 pb-1 mb-3 text-center">Professional Summary</h2>
                    <p className="text-sm text-justify text-gray-800">{summary}</p>
                </section>
            )}

            {experience.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 pb-1 mb-4 text-center">Experience</h2>
                    <div className="space-y-6">
                        {experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-lg italic">{exp.company}</h3>
                                    <span className="text-sm font-semibold">{exp.startDate} — {exp.endDate}</span>
                                </div>
                                <div className="text-sm font-semibold mb-2">{exp.position}</div>
                                <div className="text-sm text-gray-800 space-y-1">
                                    {exp.description?.split('\n').filter(Boolean).map((line, i) => (
                                        <div key={i} className="flex gap-2">
                                            <span className="shrink-0">•</span>
                                            <p>{line}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {projects.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 pb-1 mb-4 text-center">Projects</h2>
                    <div className="space-y-5">
                        {projects.map(proj => (
                            <div key={proj.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-base">{proj.name}</h3>
                                        {/* Render Live Link */}
                                        {proj.liveUrl && (
                                            <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                                                <ExternalLink className="w-3 h-3" /> Live
                                            </a>
                                        )}
                                        {/* Render GitHub Link */}
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-gray-600 hover:underline flex items-center gap-1">
                                                <ExternalLink className="w-3 h-3" /> Code
                                            </a>
                                        )}
                                    </div>
                                </div>
                                {proj.technologies && proj.technologies.length > 0 && (
                                    <div className="text-xs italic text-gray-600 mb-2">Technologies: {proj.technologies.join(', ')}</div>
                                )}
                                <p className="text-sm text-gray-800">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {education.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 pb-1 mb-4 text-center">Education</h2>
                    <div className="space-y-4">
                        {education.map(edu => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-base">{edu.school}</h3>
                                    <span className="text-sm">{edu.startDate} — {edu.endDate}</span>
                                </div>
                                <div className="text-sm italic">{edu.degree}</div>
                                {edu.description && <p className="text-sm text-gray-600 mt-1">{edu.description}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills - Now Categorized */}
            <section>
                <h2 className="text-lg font-bold uppercase tracking-wider border-b border-gray-400 pb-1 mb-3 text-center">Skills</h2>
                <div className="text-center text-sm space-y-2">
                    {skills.technical && skills.technical.length > 0 && (
                        <div><span className="font-semibold">Technical:</span> {skills.technical.join(' • ')}</div>
                    )}
                    {skills.soft && skills.soft.length > 0 && (
                        <div><span className="font-semibold">Soft Skills:</span> {skills.soft.join(' • ')}</div>
                    )}
                    {skills.tools && skills.tools.length > 0 && (
                        <div><span className="font-semibold">Tools:</span> {skills.tools.join(' • ')}</div>
                    )}
                </div>
            </section>
        </div>
    )
}
