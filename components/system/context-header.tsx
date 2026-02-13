interface ContextHeaderProps {
  headline: string
  subtext: string
}

export function ContextHeader({ headline, subtext }: ContextHeaderProps) {
  return (
    <div className="bg-card border-b border-border px-lg py-xl">
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-calm mb-md leading-tight">
        {headline}
      </h1>
      <p className="text-base md:text-lg text-muted-calm max-w-2xl">
        {subtext}
      </p>
    </div>
  )
}
