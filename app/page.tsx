
import Link from 'next/link'
import { FileText, Briefcase, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans text-foreground">

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-4xl space-y-8 animate-fade-in">
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-8"></div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight tracking-tight">
            Placement Readiness <br />
            <span className="text-primary">Platform</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A unified ecosystem to build your professional identity and discover your dream career.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-12">

            {/* Resume Builder Card */}
            <Link href="/builder" className="group relative bg-card hover:bg-secondary/20 border border-border p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-6 right-6 p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div className="text-left space-y-4">
                <h3 className="text-2xl font-serif font-bold text-foreground">AI Resume Builder</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Create ATS-friendly resumes with intelligent suggestions and real-time scoring.
                </p>
                <div className="flex items-center text-primary font-bold pt-2">
                  Start Building <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Job Matcher Card */}
            <Link href="/jobs" className="group relative bg-card hover:bg-secondary/20 border border-border p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="absolute top-6 right-6 p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              <div className="text-left space-y-4">
                <h3 className="text-2xl font-serif font-bold text-foreground">Job Matcher</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Find jobs that match your skills perfectly with our intelligent matching engine.
                </p>
                <div className="flex items-center text-primary font-bold pt-2">
                  Find Jobs <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground font-medium border-t border-border">
        KodNest Premium Build System
      </footer>

    </div>
  )
}
