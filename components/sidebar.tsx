'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Code, CheckSquare, BookOpen, User, Zap, History, FileText } from 'lucide-react'

const navItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Resume Builder',
    href: '/builder',
    icon: FileText,
  },
  {
    label: 'Analyze JD',
    href: '/dashboard/analyze',
    icon: Zap,
  },
  {
    label: 'History',
    href: '/dashboard/history',
    icon: History,
  },
  // Job Matcher Links
  {
    label: 'Job Board',
    href: '/jobs',
    icon: BookOpen, // Or another icon
  },
  {
    label: 'Job Dashboard',
    href: '/jobs/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Saved Jobs',
    href: '/jobs/saved',
    icon: CheckSquare, // Using CheckSquare as placeholder or import Bookmark
  },
  {
    label: 'Daily Digest',
    href: '/jobs/digest',
    icon: Zap,
  },
  {
    label: 'Job Settings',
    href: '/jobs/settings',
    icon: User,
  },
  {
    label: 'Proof of Work',
    href: '/jobs/proof',
    icon: Code,
  },
  {
    label: 'Test Checklist',
    href: '/jobs/test',
    icon: CheckSquare,
  },
  {
    label: 'Ship',
    href: '/jobs/ship',
    icon: Zap, // Placeholder
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="font-bold text-lg text-foreground">PlacementReady</span>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-secondary'
                }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
