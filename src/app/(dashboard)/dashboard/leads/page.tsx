import React from 'react'
import { db } from '@/lib/db'
import LeadsDashboardClient from '@/components/dashboard/LeadsDashboardClient'

export const revalidate = 0 // Disable cache for real-time leads updating

export default async function LeadsPage() {
  const inquiries = await db.inquiries.findMany()
  const courses = await db.courses.findMany()

  // Serialize dates and handle missing fields
  const serializedInquiries = inquiries.map((inq: any) => ({
    ...inq,
    createdAt: inq.createdAt ? new Date(inq.createdAt).toISOString() : new Date().toISOString()
  }))

  const serializedCourses = courses.map((c: any) => ({
    id: c.id,
    title: c.title,
    fees: c.fees,
    duration: c.duration
  }))

  return (
    <LeadsDashboardClient 
      initialInquiries={serializedInquiries} 
      courses={serializedCourses} 
    />
  )
}
