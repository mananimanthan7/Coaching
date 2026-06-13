import { db } from "@/lib/db"
import CoursesPageClient from "@/components/CoursesPageClient"

export const revalidate = 0 // Ensure fresh data on refresh

export default async function CoursesPage() {
  const courses = await db.courses.findMany({
    where: { isActive: true }
  })
  
  return <CoursesPageClient initialCourses={courses} />
}
