import React from 'react'
import { db } from '@/lib/db'
import CoursesDashboardClient from '@/components/dashboard/CoursesDashboardClient'

export const revalidate = 0 // Disable cache for real-time course CRUD operations

export default async function CoursesCRUDPage() {
  const courses = await db.courses.findMany()

  return (
    <CoursesDashboardClient initialCourses={courses} />
  )
}
