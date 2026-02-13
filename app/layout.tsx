import type { Metadata } from 'next'

import './globals.css'

export const metadata: Metadata = {
  title: 'Placement Readiness Platform',
  description: 'Practice, assess, and prepare for your dream job',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
