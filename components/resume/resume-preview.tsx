import { ResumeProfile } from '@/types/resume'
import { ClassicTemplate } from './templates/classic'
import { ModernTemplate } from './templates/modern'
import { MinimalTemplate } from './templates/minimal'

interface ResumePreviewProps {
    data: ResumeProfile
}

export function ResumePreview({ data }: ResumePreviewProps) {
    const { template, personalInfo, summary } = data

    if (!personalInfo.fullName && !summary) {
        return (
            <div className="h-full flex items-center justify-center text-muted-calm">
                <p>Start typing to see your resume update live...</p>
            </div>
        )
    }

    // Render based on selected template
    switch (template) {
        case 'classic':
            return <ClassicTemplate data={data} />
        case 'minimal':
            return <MinimalTemplate data={data} />
        case 'modern':
        default:
            return <ModernTemplate data={data} />
    }
}
