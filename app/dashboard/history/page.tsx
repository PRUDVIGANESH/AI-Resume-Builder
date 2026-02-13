'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { getHistory, saveToHistory } from '@/lib/analysis'
import { AnalysisEntry } from '@/lib/types'
import { Calendar, Trash2, Eye } from 'lucide-react'

export default function HistoryPage() {
  const router = useRouter()
  const [history, setHistory] = useState<AnalysisEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const items = getHistory()
    // Sort by most recent first
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    setHistory(items)
    setLoading(false)
  }, [])

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent navigation if clicking delete inside a card
    if (confirm('Are you sure you want to delete this analysis?')) {
      const updated = history.filter((item) => item.id !== id)
      setHistory(updated)
      // We need to mirror the logic of "save" but for full list replacement. 
      // Since saveToHistory appends/updates, we usually need a specialized delete or just overwrite localStorage.
      // Let's manually overwrite localStorage as `saveToHistory` doesn't support deletion cleanly without refactor.
      localStorage.setItem('placementHistory', JSON.stringify(updated))
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-8 text-center">
        <p className="text-muted-foreground">Loading history...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Analysis History</h1>
        <p className="text-muted-foreground">
          View and manage your previous job description analyses
        </p>
      </div>

      {history.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No analyses yet</p>
            <Link href="/dashboard/analyze">
              <Button className="btn-primary">Start Your First Analysis</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((item) => {
            // Derive categories that have skills
            const categories = Object.entries(item.extractedSkills)
              .filter(([_, skills]) => skills.length > 0)
              .map(([cat]) => cat)

            return (
              <div
                key={item.id}
                className="block cursor-pointer"
                onClick={() => router.push(`/dashboard/results?id=${item.id}`)}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground">
                          {item.company || 'Unknown Company'} - {item.role || 'Unknown Role'}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-primary">
                          {item.finalScore}
                        </div>
                        <p className="text-xs text-muted-foreground">Readiness</p>
                      </div>
                    </div>

                    {/* Skills Badges */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {categories.slice(0, 3).map((category) => (
                          <Badge key={category} variant="secondary" className="capitalize">
                            {category}
                          </Badge>
                        ))}
                        {categories.length > 3 && (
                          <Badge variant="outline">+{categories.length - 3} more</Badge>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        className="flex items-center gap-2 pl-0 hover:bg-transparent hover:underline justify-start"
                        onClick={(e) => {
                          e.stopPropagation()
                          router.push(`/dashboard/results?id=${item.id}`)
                        }}
                      >
                        <Eye className="w-4 h-4" />
                        View Analysis
                      </Button>
                      <Button
                        onClick={(e) => handleDelete(item.id, e)}
                        variant="ghost"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}


