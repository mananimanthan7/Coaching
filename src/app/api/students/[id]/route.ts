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
    const { name, phone, email, address, courseId, joinDate, isActive } = body
    
    const updateData: any = {}
    if (name !== undefined) updateData.name = name
    if (phone !== undefined) updateData.phone = phone
    if (email !== undefined) updateData.email = email
    if (address !== undefined) updateData.address = address
    if (courseId !== undefined) updateData.courseId = courseId
    if (joinDate !== undefined) updateData.joinDate = new Date(joinDate)
    if (isActive !== undefined) updateData.isActive = isActive
    
    const student = await db.students.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(student)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update student" }, { status: 500 })
  }
}
