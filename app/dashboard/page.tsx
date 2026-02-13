'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts'
import { Calendar } from 'lucide-react'

const radarData = [
  { subject: 'DSA', value: 75 },
  { subject: 'System Design', value: 60 },
  { subject: 'Communication', value: 80 },
  { subject: 'Resume', value: 85 },
  { subject: 'Aptitude', value: 70 },
]

const assessments = [
  { title: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
  { title: 'System Design Review', date: 'Wed', time: '2:00 PM' },
  { title: 'HR Interview Prep', date: 'Friday', time: '11:00 AM' },
]

export default function DashboardPage() {
  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground mb-8">
          Track your placement preparation progress
        </p>

        {/* Top Row - Overall Readiness & Skill Breakdown */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Overall Readiness */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Readiness</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-8">
              <CircularProgressIndicator score={72} maxScore={100} />
              <p className="text-sm text-muted-foreground mt-4">Readiness Score</p>
            </CardContent>
          </Card>

          {/* Skill Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Skill Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Score"
                    dataKey="value"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Middle Row - Continue Practice & Weekly Goals */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Continue Practice */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Continue Practice</CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="text-base font-semibold text-foreground mb-2">
                Dynamic Programming
              </h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="text-sm font-semibold text-foreground">3/10</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: '30%' }}
                  ></div>
                </div>
              </div>
              <Button className="w-full btn-primary">Continue</Button>
            </CardContent>
          </Card>

          {/* Weekly Goals */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Weekly Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Problems Solved</span>
                  <span className="text-sm font-semibold text-foreground">12/20</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary"
                    style={{ width: '60%' }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                  <div
                    key={day}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                        idx < 4
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-muted-foreground'
                      }`}
                    >
                      {day.charAt(0)}
                    </div>
                    <span className="text-xs text-muted-foreground">{day}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row - Upcoming Assessments */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assessments.map((assessment, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 pb-4 last:pb-0 border-b last:border-b-0"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      {assessment.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {assessment.date} at {assessment.time}
                    </p>
                  </div>
                  <Button variant="outline" className="text-xs">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

interface CircularProgressIndicatorProps {
  score: number
  maxScore: number
}

function CircularProgressIndicator({
  score,
  maxScore,
}: CircularProgressIndicatorProps) {
  const percentage = (score / maxScore) * 100
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative w-32 h-32">
      <svg
        className="w-full h-full transform -rotate-90"
        viewBox="0 0 120 120"
      >
        {/* Background circle */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="8"
        />
        {/* Progress circle */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="hsl(245, 58%, 51%)"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.5s ease-in-out',
          }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-primary">{score}</span>
        <span className="text-xs text-muted-foreground">/100</span>
      </div>
    </div>
  )
}
