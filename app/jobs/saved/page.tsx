
'use client';

import { useState, useEffect } from 'react';
import { jobs, type Job } from '@/lib/jobs/data';
import JobCard from '@/components/jobs/job-card';
import JobModal from '@/components/jobs/job-modal';
import { Bookmark } from 'lucide-react';
import { toast } from 'sonner';

export default function JobsSavedPage() {
    const [savedJobs, setSavedJobs] = useState<string[]>([]);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Status State
    const [jobStatus, setJobStatus] = useState<Record<string, string>>({});

    useEffect(() => {
        const saved = localStorage.getItem('savedJobs');
        if (saved) {
            setSavedJobs(JSON.parse(saved));
        }

        const storedStatus = localStorage.getItem('jobTrackerStatus');
        if (storedStatus) {
            setJobStatus(JSON.parse(storedStatus));
        }
    }, []);

    const toggleSave = (id: string) => {
        let newSaved;
        if (savedJobs.includes(id)) {
            newSaved = savedJobs.filter((jobId) => jobId !== id);
        } else {
            newSaved = [...savedJobs, id];
        }
        setSavedJobs(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
    };

    const handleViewJob = (job: Job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const handleStatusChange = (id: string, newStatus: string) => {
        const updatedStatus = { ...jobStatus, [id]: newStatus };
        setJobStatus(updatedStatus);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(updatedStatus));

        // Show Toast
        toast.success(`Status updated to: ${newStatus}`);
    };

    const savedJobObjects = jobs.filter((job) => savedJobs.includes(job.id));

    return (
        <div className="animate-fade-in relative">
            <div className="mb-8">
                <h1 className="text-3xl font-serif font-bold text-foreground">Saved Jobs</h1>
                <p className="text-muted-foreground mt-1">
                    You have saved {savedJobObjects.length} jobs.
                </p>
            </div>

            {savedJobObjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedJobObjects.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={true}
                            onToggleSave={toggleSave}
                            onView={handleViewJob}
                            status={jobStatus[job.id] || 'Not Applied'}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div className="bg-card rounded-lg border border-border p-12 text-center shadow-sm">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-secondary mb-6">
                        <Bookmark className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-foreground">No saved jobs</h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm mx-auto">
                        Jobs you save from your dashboard will appear here for easy access and application tracking.
                    </p>
                </div>
            )}

            <JobModal
                job={selectedJob}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}
