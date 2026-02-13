'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Rocket, CheckCircle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useToast } from '@/hooks/use-toast'

export default function ShipPage() {
    const router = useRouter()
    const { toast } = useToast()
    const [isAuthorized, setIsAuthorized] = useState(false)

    useEffect(() => {
        // Security Check
        const saved = localStorage.getItem('prp-test-checklist')
        let passedCount = 0

        if (saved) {
            try {
                const items = JSON.parse(saved)
                passedCount = Array.isArray(items) ? items.length : 0
            } catch (e) {
                console.error(e)
            }
        }

        if (passedCount < 10) { // Must match the 10 items in test page
            toast({
                title: "Access Denied",
                description: "You must complete all 10 QA checks before accessing the shipping terminal.",
                variant: "destructive"
            })
            router.push('/prp/07-test')
        } else {
            setIsAuthorized(true)
        }
    }, [router, toast])

    if (!isAuthorized) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-900 text-white">
                <div className="animate-pulse flex flex-col items-center gap-4">
                    <div className="h-4 w-4 rounded-full bg-red-500 animate-ping" />
                    <p>Verifying clearance...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-neutral-950 text-white p-8 font-sans flex items-center justify-center relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-neutral-950 to-neutral-950 pointer-events-none" />

            <div className="max-w-2xl w-full relative z-10 text-center space-y-8">

                <div className="inline-flex items-center justify-center p-4 rounded-full bg-green-500/10 text-green-400 ring-1 ring-green-500/50 mb-4 animate-in zoom-in duration-500">
                    <CheckCircle className="w-12 h-12" />
                </div>

                <h1 className="text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-neutral-500">
                    Ready to Ship
                </h1>

                <p className="text-xl text-neutral-400 max-w-lg mx-auto leading-relaxed">
                    All quality assurance protocols have been passed. The Placement Readiness Platform is stable, verified, and ready for deployment.
                </p>

                <div className="grid gap-4 max-w-sm mx-auto pt-8">
                    <Button asChild className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20">
                        <Link href="/prp/proof">
                            <Rocket className="w-5 h-5 mr-2" />
                            Deploy to Production
                        </Link>
                    </Button>

                    <Link href="/dashboard">
                        <Button variant="ghost" className="w-full text-neutral-400 hover:text-white">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Return to Dashboard
                        </Button>
                    </Link>
                </div>

                <div className="pt-12 text-xs text-neutral-600 uppercase tracking-widest">
                    System Status: NOMINAL • Build: STABLE • QA: PASSED
                </div>
            </div>
        </div>
    )
}
