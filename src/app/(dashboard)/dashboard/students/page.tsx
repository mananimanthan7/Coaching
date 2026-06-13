import React from 'react'
import { db } from '@/lib/db'
import StudentsDashboardClient from '@/components/dashboard/StudentsDashboardClient'

export const revalidate = 0 // Disable cache for real-time students updating

export default async function StudentsPage() {
  const students = await db.students.findMany()
  const courses = await db.courses.findMany()
  const fees = await db.fees.findMany()

  // Serialize dates for props safety
  const serializedStudents = students.map((s: any) => ({
    ...s,
    joinDate: s.joinDate ? new Date(s.joinDate).toISOString() : new Date().toISOString()
  }))

  const serializedCourses = courses.map((c: any) => ({
    id: c.id,
    title: c.title,
    fees: c.fees,
    duration: c.duration,
    category: c.category
  }))

  const serializedFees = fees.map((f: any) => ({
    ...f,
    dueDate: f.dueDate ? new Date(f.dueDate).toISOString() : new Date().toISOString(),
    paidDate: f.paidDate ? new Date(f.paidDate).toISOString() : null
  }))

  return (
    <StudentsDashboardClient 
      initialStudents={serializedStudents} 
      courses={serializedCourses} 
      fees={serializedFees} 
    />
  )
}
