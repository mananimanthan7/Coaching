import { db } from "@/lib/db"
import AboutPageClient from "@/components/AboutPageClient"

export const revalidate = 0

export default async function AboutPage() {
  const coursesCount = await db.courses.findMany({ where: { isActive: true } }).then(c => c.length)
  const studentsCount = await db.students.findMany({ where: { isActive: true } }).then(s => s.length)
  
  return <AboutPageClient coursesCount={coursesCount} studentsCount={studentsCount} />
}
