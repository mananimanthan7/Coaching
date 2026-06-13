import React from 'react'
import { db } from '@/lib/db'
import Link from 'next/link'
import { 
  Users, 
  BookOpen, 
  Inbox, 
  CreditCard, 
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

export const revalidate = 0 // Fetch fresh stats every render

export default async function DashboardOverview() {
  const students = await db.students.findMany()
  const courses = await db.courses.findMany()
  const inquiries = await db.inquiries.findMany()
  const fees = await db.fees.findMany()

  const courseMap = new Map<string, any>(courses.map((c: any) => [c.id, c]))
  const studentMap = new Map<string, any>(students.map((s: any) => [s.id, s]))

  // Calculations
  const activeStudentsCount = students.filter((s: any) => s.isActive).length
  const activeCoursesCount = courses.filter((c: any) => c.isActive).length
  const newLeadsCount = inquiries.filter((i: any) => i.status === 'NEW').length
  
  const pendingFeesSum = fees
    .filter((f: any) => f.status === 'PENDING')
    .reduce((sum: number, f: any) => sum + f.amount, 0)

  // Recent 5 Inquiries
  const recentInquiries = [...inquiries]
    .sort((a: any, b: any) => new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime())
    .slice(0, 5)
    .map((inq: any) => ({
      ...inq,
      courseTitle: courseMap.get(inq.courseId || '')?.title || 'General / Demo'
    }))

  // Recent 5 Fee Records
  const recentFees = [...fees]
    .sort((a: any, b: any) => {
      // Sort by paidDate desc if paid, else by dueDate desc
      const dateA = a.paidDate ? new Date(a.paidDate) : new Date(a.dueDate)
      const dateB = b.paidDate ? new Date(b.paidDate) : new Date(b.dueDate)
      return dateB.getTime() - dateA.getTime()
    })
    .slice(0, 5)
    .map((fee: any) => ({
      ...fee,
      studentName: studentMap.get(fee.studentId)?.name || 'Unknown Student'
    }))

  // Currency Formatter
  const formatINR = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  // Date Formatter
  const formatDate = (dateInput: Date | string | null) => {
    if (!dateInput) return 'N/A'
    const date = new Date(dateInput)
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-8 text-left">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-primary">Dashboard Overview</h1>
          <p className="text-sm text-slate-500">Welcome back. Here is the current academic status of EduTrack Rajkot.</p>
        </div>
        <div className="text-xs text-slate-400 font-mono bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs">
          Last sync: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Grid of 4 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Students */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Students</span>
            <div className="text-2xl font-extrabold text-primary">{activeStudentsCount}</div>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-650 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
        </div>

        {/* Card 2: Courses */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Programs</span>
            <div className="text-2xl font-extrabold text-primary">{activeCoursesCount}</div>
          </div>
          <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>

        {/* Card 3: Inquiries */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Inquiries</span>
            <div className="text-2xl font-extrabold text-accent">{newLeadsCount}</div>
          </div>
          <div className="p-3 bg-orange-50 text-accent rounded-xl">
            <Inbox className="h-6 w-6" />
          </div>
        </div>

        {/* Card 4: Pending Fees */}
        <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Fees Collection</span>
            <div className="text-2xl font-extrabold text-rose-650">{formatINR(pendingFeesSum)}</div>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <CreditCard className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Inquiries & Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Column 1: Recent Inquiries */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                <Inbox className="h-5 w-5 text-accent" />
                <span>Recent Inquiries</span>
              </h2>
              <Link
                href="/dashboard/leads"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            
            <div className="divide-y divide-slate-100">
              {recentInquiries.length > 0 ? (
                recentInquiries.map((inq) => (
                  <div key={inq.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="min-w-0 pr-4 space-y-1">
                      <div className="font-bold text-slate-800 text-sm truncate">{inq.name}</div>
                      <div className="text-xs text-slate-500 truncate">
                        Phone: {inq.phone} • {inq.courseTitle}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        inq.status === 'NEW'
                          ? 'bg-blue-50 border-blue-200 text-blue-600'
                          : inq.status === 'CONTACTED'
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                      }`}>
                        {inq.status}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {formatDate(inq.createdAt || null)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-400 text-sm">No recent inquiries.</div>
              )}
            </div>
          </div>
        </div>

        {/* Column 2: Recent Payments & Fees */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-indigo-600" />
                <span>Recent Payments</span>
              </h2>
              <Link
                href="/dashboard/fees"
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {recentFees.length > 0 ? (
                recentFees.map((fee) => (
                  <div key={fee.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="min-w-0 pr-4 space-y-1">
                      <div className="font-bold text-slate-800 text-sm truncate">{fee.studentName}</div>
                      <div className="text-xs text-slate-500 font-medium">
                        {fee.status === 'PAID' ? `Paid via ${fee.method || 'Cash'}` : 'Due on ' + formatDate(fee.dueDate)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="font-bold text-slate-900 text-sm">{formatINR(fee.amount)}</div>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        fee.status === 'PAID'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                          : 'bg-rose-50 border-rose-200 text-rose-600'
                      }`}>
                        {fee.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-400 text-sm">No recent fee collections.</div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
