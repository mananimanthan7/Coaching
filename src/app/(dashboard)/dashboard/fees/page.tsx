import React from 'react'
import { db } from '@/lib/db'
import FeesDashboardClient from '@/components/dashboard/FeesDashboardClient'

export const revalidate = 0 // Disable cache for real-time fees updating

export default async function FeesPage() {
  const fees = await db.fees.findMany()
  const students = await db.students.findMany()
  const courses = await db.courses.findMany()

  // Serialize dates for props safety
  const serializedFees = fees.map((f: any) => ({
    ...f,
    dueDate: f.dueDate ? new Date(f.dueDate).toISOString() : new Date().toISOString(),
    paidDate: f.paidDate ? new Date(f.paidDate).toISOString() : null
  }))

  const serializedStudents = students.map((s: any) => ({
    id: s.id,
    name: s.name,
    phone: s.phone,
    courseId: s.courseId
  }))

  const serializedCourses = courses.map((c: any) => ({
    id: c.id,
    title: c.title
  }))

  return (
    <FeesDashboardClient 
      initialFees={serializedFees} 
      students={serializedStudents} 
      courses={serializedCourses} 
    />
  )
}
