
'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function JobsLandingPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight max-w-3xl">
                Stop Missing The <span className="text-primary">Right Jobs</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light">
                Precision-matched job discovery delivered daily at 9AM.
                No noise. Just the opportunities that matter.
            </p>
            <div className="pt-4">
                <Link
                    href="/jobs/settings"
                    className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 transition-colors shadow-sm"
                >
                    Start Tracking
                    <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
                </Link>
            </div>
        </div>
    );
}
