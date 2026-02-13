'use client'

import { useEffect } from 'react'

export default function ProfilePage() {
  useEffect(() => {
    localStorage.setItem('prp-step-profile', 'true')
  }, [])

  return (
    <div className="p-8">
      <div className="max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Profile</h1>
        <p className="text-muted-foreground mb-8">
          Manage your account and preferences
        </p>

        <div className="card">
          <h2 className="text-2xl font-bold text-foreground mb-4">User Profile</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Email</p>
              <p className="text-foreground">user@example.com</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted-foreground">Member Since</p>
              <p className="text-foreground">2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
