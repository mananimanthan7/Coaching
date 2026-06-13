import { db } from "@/lib/db"
import LandingPageClient from "@/components/LandingPageClient"

export const revalidate = 0 // Disable cache for real-time dashboard sync

export default async function LandingPage() {
  const courses = await db.courses.findMany({
    where: { isActive: true }
  })
  
  return <LandingPageClient initialCourses={courses} />
}
