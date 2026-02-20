
'use client';

import { useState, useEffect } from 'react';
import { Mail, Copy, Check, FileText, AlertCircle, Activity } from 'lucide-react';
import { jobs, type Job } from '@/lib/jobs/data';
import { calculateMatchScore, getScoreColor } from '@/lib/jobs/scoring';
import type { UserPreferences } from '@/lib/jobs/types';
import { toast } from 'sonner';

interface DigestJob extends Job {
    matchScore: number;
}

export default function JobsDigestPage() {
    const [digest, setDigest] = useState<DigestJob[]>([]);
    const [prefs, setPrefs] = useState<UserPreferences | null>(null);
    const [generatedDate, setGeneratedDate] = useState<string | null>(null);
    const [isCopied, setIsCopied] = useState(false);
    const [statusUpdates, setStatusUpdates] = useState<{ job: Job, status: string }[]>([]);

    useEffect(() => {
        // Load preferences
        const storedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (storedPrefs) {
            setPrefs(JSON.parse(storedPrefs));
        }

        // Check for today's digest
        const today = new Date().toISOString().split('T')[0];
        const storedDigest = localStorage.getItem(`jobTrackerDigest_${today}`);

        if (storedDigest) {
            setDigest(JSON.parse(storedDigest));
            setGeneratedDate(today);
        }

        // Load Status Updates for "Recent Activity"
        const storedStatus = localStorage.getItem('jobTrackerStatus');
        if (storedStatus) {
            const statusMap: Record<string, string> = JSON.parse(storedStatus);
            const updates = Object.entries(statusMap)
                .filter(([_, status]) => status !== 'Not Applied')
                .map(([jobId, status]) => {
                    const job = jobs.find(j => j.id === jobId);
                    return job ? { job, status } : null;
                })
                .filter(item => item !== null) as { job: Job, status: string }[];
            setStatusUpdates(updates);
        }

    }, []);

    const generateDigest = () => {
        if (!prefs) return;

        const today = new Date().toISOString().split('T')[0];

        // 1. Calculate Scores
        const scoredJobs = jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, prefs)
        }));

        // 2. Sort: Match Score (desc) -> Posted Date (asc)
        scoredJobs.sort((a, b) => {
            if (b.matchScore !== a.matchScore) {
                return b.matchScore - a.matchScore;
            }
            return a.postedDaysAgo - b.postedDaysAgo;
        });

        // 3. Take Top 10
        const top10 = scoredJobs.slice(0, 10);

        // 4. Persist
        setDigest(top10);
        setGeneratedDate(today);
        localStorage.setItem(`jobTrackerDigest_${today}`, JSON.stringify(top10));
    };

    const copyToClipboard = () => {
        if (digest.length === 0) return;

        const text = digest.map((job, i) =>
            `${i + 1}. ${job.title} at ${job.company}\n   Location: ${job.location} | Match: ${job.matchScore}%\n   Link: ${job.applyUrl}\n`
        ).join('\n');

        const header = `My 9AM Job Digest - ${generatedDate}\n-----------------------------------\n\n`;
        navigator.clipboard.writeText(header + text);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        toast.success("Digest copied to clipboard!");
    };

    const createEmailDraft = () => {
        if (digest.length === 0) return;

        const subject = encodeURIComponent("My 9AM Job Digest");
        const bodyText = digest.map((job, i) =>
            `${i + 1}. ${job.title} at ${job.company}%0D%0A   Location: ${job.location} | Match: ${job.matchScore}%%0D%0A   Link: ${job.applyUrl}%0D%0A`
        ).join('%0D%0A');

        const header = `My 9AM Job Digest - ${generatedDate}%0D%0A-----------------------------------%0D%0A%0D%0A`;
        window.location.href = `mailto:?subject=${subject}&body=${header}${bodyText}`;
    };

    if (!prefs) {
        return (
            <div className="animate-fade-in text-center py-20">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-50 mb-6">
                    <AlertCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-foreground">Setup Required</h2>
                <p className="mt-2 text-muted-foreground">Set your preferences in Settings to generate a personalized digest.</p>
                <div className="mt-6">
                    <a href="/jobs/settings" className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">Go to Settings</a>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in pb-20 max-w-3xl mx-auto">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-foreground">Daily Digest</h1>
                    <p className="text-muted-foreground mt-1">Your curated list of top opportunities.</p>
                </div>
                {!generatedDate && (
                    <button
                        onClick={generateDigest}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors shadow-sm"
                    >
                        <Mail className="h-4 w-4" />
                        Generate Today's 9AM Digest (Simulated)
                    </button>
                )}
            </div>

            {/* Status Updates Section */}
            {statusUpdates.length > 0 && (
                <div className="bg-card rounded-xl shadow-sm border border-border p-6 mb-8 animate-fade-in">
                    <div className="flex items-center gap-2 mb-4">
                        <Activity className="h-5 w-5 text-primary" />
                        <h3 className="font-serif font-bold text-lg text-foreground">Recent Status Updates</h3>
                    </div>
                    <div className="space-y-3">
                        {statusUpdates.map(({ job, status }) => (
                            <div key={job.id} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                                <div>
                                    <p className="font-medium text-foreground">{job.title}</p>
                                    <p className="text-sm text-muted-foreground">{job.company}</p>
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full border ${status === 'Applied' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                    status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-100' :
                                        status === 'Selected' ? 'bg-green-50 text-green-700 border-green-100' :
                                            'bg-secondary text-secondary-foreground'
                                    }`}>
                                    {status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {digest.length > 0 ? (
                <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden">
                    {/* Digest Header */}
                    <div className="bg-secondary/30 border-b border-border p-8 text-center">
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-card border border-border shadow-sm mb-4">
                            <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-foreground">Top 10 Jobs For You — 9AM Digest</h2>
                        <p className="text-muted-foreground mt-1">{generatedDate}</p>
                        <p className="text-xs text-muted-foreground/60 mt-2 italic">Demo Mode: Daily 9AM trigger simulated manually.</p>
                    </div>

                    {/* Job List */}
                    <div className="divide-y divide-border">
                        {digest.map((job) => (
                            <div key={job.id} className="p-6 hover:bg-secondary/20 transition-colors group">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{job.title}</h3>
                                        <p className="text-muted-foreground">{job.company} • {job.location}</p>
                                        <p className="text-sm text-muted-foreground/80 mt-1">{job.experience} • {job.salaryRange}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className={`text-xs font-bold px-2 py-1 rounded-md border ${getScoreColor(job.matchScore)}`}>
                                            {job.matchScore}% Match
                                        </span>
                                        <a href={job.applyUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-primary hover:underline">
                                            Apply Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer / Actions */}
                    <div className="bg-secondary/30 border-t border-border p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-muted-foreground">This digest was generated based on your preferences.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={copyToClipboard}
                                className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-md text-sm text-foreground hover:bg-secondary transition-colors"
                            >
                                {isCopied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                                {isCopied ? "Copied" : "Copy Digest"}
                            </button>
                            <button
                                onClick={createEmailDraft}
                                className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border rounded-md text-sm text-foreground hover:bg-secondary transition-colors"
                            >
                                <FileText className="h-4 w-4" />
                                Create Email Draft
                            </button>
                        </div>
                    </div>
                </div>
            ) : generatedDate ? (
                <div className="text-center py-20 bg-card rounded-xl border border-border">
                    <p className="text-muted-foreground">No matching roles today. Check again tomorrow.</p>
                </div>
            ) : (
                <div className="text-center py-20 border-2 border-dashed border-border rounded-xl">
                    <p className="text-muted-foreground">Click the button above to simulate today's digest generation.</p>
                </div>
            )}
        </div>
    );
}
