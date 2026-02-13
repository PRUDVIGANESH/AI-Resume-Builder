import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center font-sans text-foreground p-6">

      <div className="max-w-3xl text-center space-y-8">
        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold text-calm leading-tight">
          Build a Resume<br />
          <span className="text-primary">That Gets Read.</span>
        </h1>

        <p className="text-xl text-muted-calm max-w-xl mx-auto leading-relaxed">
          Create a professional, premium resume in minutes. No clutter, just clean design and powerful content.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            href="/builder"
            className="btn-primary px-8 py-4 text-lg font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          >
            Start Building
          </Link>
          <Link
            href="/rb/01-problem"
            className="px-8 py-4 text-lg font-medium text-calm hover:bg-secondary rounded-lg transition-colors border border-transparent hover:border-border"
          >
            View Build Track
          </Link>
        </div>
      </div>

      <footer className="fixed bottom-6 text-sm text-muted-calm font-medium">
        KodNest Premium Build System
      </footer>

    </div>
  )
}
