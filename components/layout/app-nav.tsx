'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function AppNav() {
    const pathname = usePathname()

    const isActive = (path: string) => pathname === path

    return (
        <nav className="border-b border-border bg-card sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="font-serif font-bold text-xl text-calm">
                        AI Resume Builder
                    </Link>

                    <div className="flex items-center gap-1">
                        <Link
                            href="/builder"
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive('/builder') ? 'bg-secondary text-calm' : 'text-muted-calm hover:text-calm'
                                }`}
                        >
                            Builder
                        </Link>
                        <Link
                            href="/preview"
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive('/preview') ? 'bg-secondary text-calm' : 'text-muted-calm hover:text-calm'
                                }`}
                        >
                            Preview
                        </Link>
                        <Link
                            href="/proof"
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive('/proof') ? 'bg-secondary text-calm' : 'text-muted-calm hover:text-calm'
                                }`}
                        >
                            Proof
                        </Link>
                        <Link
                            href="/jobs"
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive('/jobs') ? 'bg-secondary text-calm' : 'text-muted-calm hover:text-calm'
                                }`}
                        >
                            Jobs
                        </Link>
                    </div>
                </div>

                <div className="text-xs text-muted-calm font-mono">
                    v0.1.0-beta
                </div>
            </div>
        </nav>
    )
}
