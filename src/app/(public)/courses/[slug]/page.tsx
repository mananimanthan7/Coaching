import { db } from "@/lib/db"
import CourseDetailClient from "@/components/CourseDetailClient"
import { notFound } from "next/navigation"

export const revalidate = 0

export default async function CourseDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params
  const { slug } = resolvedParams

  const course = await db.courses.findUnique({
    where: { slug }
  })
  
  if (!course || !course.isActive) {
    notFound()
  }
  
  return <CourseDetailClient course={course} />
}
