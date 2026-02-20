
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Lock, Rocket } from 'lucide-react';
import { toast } from 'sonner';

export default function JobsShipPage() {
    const [isLocked, setIsLocked] = useState(true);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const stored = localStorage.getItem('jobTrackerTestStatus');
        if (stored) {
            const checkedItems: string[] = JSON.parse(stored);
            // Must match the 10 items in TestPage
            if (checkedItems.length >= 10) {
                setIsLocked(false);
            }
        }
    }, []);

    if (!isMounted) return null;

    if (isLocked) {
        return (
            <div className="animate-fade-in flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <div className="h-20 w-20 bg-secondary rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <Lock className="h-10 w-10 text-muted-foreground" />
                </div>
                <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Access Locked</h1>
                <p className="text-muted-foreground max-w-md mb-8">
                    You cannot access the shipping page until all pre-flight checks are completed.
                </p>
                <Link
                    href="/jobs/test"
                    className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-md"
                >
                    Go to Test Checklist
                </Link>
            </div>
        );
    }

    return (
        <div className="animate-fade-in flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="relative">
                <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-50 animate-pulse"></div>
                <div className="relative h-24 w-24 bg-green-50 rounded-full flex items-center justify-center mb-6 border-2 border-green-100">
                    <Rocket className="h-12 w-12 text-green-600 ml-1" />
                </div>
            </div>

            <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Ready for Liftoff!</h1>
            <p className="text-lg text-muted-foreground max-w-md mb-8">
                All systems functional. The application is ready to be shipped.
                <br />
                <span className="text-sm text-muted-foreground/60 block mt-2">(This is a simulated deployment screen)</span>
            </p>

            <div className="flex gap-4">
                <button
                    onClick={() => toast.success("Deployment sequence initiated! (Simulated)")}
                    className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-transform hover:scale-105 shadow-lg"
                >
                    SHIP IT 🚀
                </button>
                <Link
                    href="/jobs/dashboard"
                    className="px-8 py-3 bg-card text-foreground font-medium rounded-lg border border-border hover:bg-secondary transition-colors"
                >
                    Back to Dashboard
                </Link>
            </div>
        </div>
    );
}
