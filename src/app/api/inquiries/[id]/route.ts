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
    const { status, name, phone, email, city, message, courseId } = body
    
    const updateData: any = {}
    if (status !== undefined) updateData.status = status
    if (name !== undefined) updateData.name = name
    if (phone !== undefined) updateData.phone = phone
    if (email !== undefined) updateData.email = email
    if (city !== undefined) updateData.city = city
    if (message !== undefined) updateData.message = message
    if (courseId !== undefined) updateData.courseId = courseId
    
    const inquiry = await db.inquiries.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(inquiry)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 })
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
    await db.inquiries.delete({
      where: { id }
    })
    
    return NextResponse.json({ message: "Inquiry deleted successfully" })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete inquiry" }, { status: 500 })
  }
}
