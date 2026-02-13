'use client'

import { useState } from 'react'

interface SecondaryPanelProps {
  stepTitle: string
  stepDescription: string
  prompt: string
  onCopy?: () => void
  onBuild?: () => void
  onSuccess?: () => void
  onError?: () => void
  onAddScreenshot?: () => void
}

export function SecondaryPanel({
  stepTitle,
  stepDescription,
  prompt,
  onCopy,
  onBuild,
  onSuccess,
  onError,
  onAddScreenshot,
}: SecondaryPanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    onCopy?.()
  }

  return (
    <div className="bg-card border-l border-border flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-lg py-md">
        <h4 className="font-serif font-bold text-lg text-calm mb-sm">
          {stepTitle}
        </h4>
        <p className="text-sm text-muted-calm">{stepDescription}</p>
      </div>

      {/* Prompt Box */}
      <div className="flex-1 px-lg py-md overflow-y-auto">
        <div className="bg-secondary rounded-lg p-md border border-border">
          <p className="text-sm text-calm font-mono leading-relaxed">
            {prompt}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="border-t border-border px-lg py-md space-y-md">
        <button
          onClick={handleCopy}
          className="w-full btn-primary"
        >
          {copied ? '✓ Copied' : 'Copy Prompt'}
        </button>

        <button
          onClick={onBuild}
          className="w-full btn-secondary"
        >
          Build in Lovable
        </button>

        <div className="grid grid-cols-2 gap-md">
          <button
            onClick={onSuccess}
            className="px-md py-sm border border-border rounded text-sm font-medium text-calm hover:bg-secondary transition-calm"
          >
            ✓ It Worked
          </button>
          <button
            onClick={onError}
            className="px-md py-sm border border-border rounded text-sm font-medium text-destructive hover:bg-secondary transition-calm"
          >
            ✗ Error
          </button>
        </div>

        <button
          onClick={onAddScreenshot}
          className="w-full px-md py-sm border border-border rounded text-sm font-medium text-calm hover:bg-secondary transition-calm"
        >
          Add Screenshot
        </button>
      </div>
    </div>
  )
}
