'use client'

import Link from 'next/link'
import { Code, Video, BarChart3 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-bold text-lg text-foreground">PlacementReady</span>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <Link
              href="/dashboard"
              className="btn-primary"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Ace Your Placement
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Practice, assess, and prepare for your dream job
          </p>
          <Link
            href="/dashboard"
            className="btn-primary inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-card py-20 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
            Why Choose PlacementReady?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Practice Problems
              </h3>
              <p className="text-muted-foreground">
                Solve hundreds of curated coding problems with detailed solutions
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Mock Interviews
              </h3>
              <p className="text-muted-foreground">
                Conduct realistic interviews with experienced mentors and AI
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Track Progress
              </h3>
              <p className="text-muted-foreground">
                Monitor your improvement with detailed analytics and insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <p className="text-center text-muted-foreground">
            © 2024 PlacementReady. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
