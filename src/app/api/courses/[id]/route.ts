import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import { auth } from "@/auth"

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const { id } = await params
    const body = await req.json()
    const { title, slug, description, duration, fees, category, isActive } = body
    
    const updateData: any = {}
    if (title !== undefined) updateData.title = title
    if (slug !== undefined) updateData.slug = slug
    if (description !== undefined) updateData.description = description
    if (duration !== undefined) updateData.duration = duration
    if (fees !== undefined) updateData.fees = parseFloat(fees)
    if (category !== undefined) updateData.category = category
    if (isActive !== undefined) updateData.isActive = isActive
    
    const course = await db.courses.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(course)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update course" }, { status: 500 })
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const { id } = await params
    await db.courses.delete({
      where: { id }
    })
    
    return NextResponse.json({ message: "Course deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 })
  }
}
