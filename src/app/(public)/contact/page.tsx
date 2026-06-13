import { db } from "@/lib/db"
import ContactPageClient from "@/components/ContactPageClient"

export const revalidate = 0 // Ensure fresh data

export default async function ContactPage() {
  const courses = await db.courses.findMany({
    where: { isActive: true }
  })
  
  return <ContactPageClient courses={courses} />
}
