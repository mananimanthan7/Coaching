import React from 'react'
import { auth } from '@/auth'
import DashboardSidebar from '@/components/DashboardSidebar'

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  
  const adminName = session?.user?.name || 'Administrator'
  const adminEmail = session?.user?.email || 'admin@edutrack.in'

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Navigation */}
      <DashboardSidebar adminName={adminName} adminEmail={adminEmail} />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Spacer for mobile toggle */}
        <header className="h-16 lg:hidden flex items-center justify-end px-6 border-b border-slate-200 bg-white">
          <span className="font-serif text-lg font-bold text-primary">
            Edu<span className="text-accent font-sans">Track</span>
          </span>
        </header>

        {/* Dashboard Pages Content */}
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
