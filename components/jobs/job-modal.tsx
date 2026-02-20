
import React from 'react';
import type { Job } from '@/lib/jobs/data';
import { X, MapPin, Briefcase, IndianRupee, Clock, Building2, ExternalLink } from 'lucide-react';

interface JobModalProps {
    job: Job | null;
    isOpen: boolean;
    onClose: () => void;
}

const JobModal: React.FC<JobModalProps> = ({ job, isOpen, onClose }) => {
    if (!isOpen || !job) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-background rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative animate-scale-in border border-border">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-6 md:p-8">
                    <div className="flex items-start gap-4 mb-6">
                        <div className="h-14 w-14 rounded-xl bg-secondary flex items-center justify-center border border-border shrink-0">
                            <Building2 className="h-7 w-7 text-muted-foreground" />
                        </div>
                        <div>
                            <h2 className="font-serif font-bold text-2xl text-foreground mb-1">{job.title}</h2>
                            <p className="text-muted-foreground font-medium text-lg">{job.company}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-secondary/50 p-3 rounded-lg border border-border">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">Location</p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                {job.location}
                            </div>
                        </div>
                        <div className="bg-secondary/50 p-3 rounded-lg border border-border">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">Experience</p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                                {job.experience}
                            </div>
                        </div>
                        <div className="bg-secondary/50 p-3 rounded-lg border border-border">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">Salary</p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                <IndianRupee className="h-3.5 w-3.5 text-muted-foreground" />
                                {job.salaryRange}
                            </div>
                        </div>
                        <div className="bg-secondary/50 p-3 rounded-lg border border-border">
                            <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">Posted</p>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                                {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-serif font-bold text-foreground mb-3">About the Role</h3>
                            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{job.description}</p>
                        </div>

                        <div>
                            <h3 className="text-lg font-serif font-bold text-foreground mb-3">Skills Required</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-foreground bg-background border border-border rounded-lg hover:bg-secondary transition-colors"
                        >
                            Close
                        </button>
                        <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors shadow-sm"
                        >
                            Apply Now
                            <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobModal;
