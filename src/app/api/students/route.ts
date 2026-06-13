import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import { auth } from "@/auth"

export async function GET() {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const students = await db.students.findMany()
    return NextResponse.json(students)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const body = await req.json()
    const { name, phone, email, address, courseId, joinDate, isActive, fees } = body
    
    if (!name || !phone || !courseId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    const student = await db.students.create({
      data: {
        name,
        phone,
        email: email || null,
        address: address || null,
        courseId,
        joinDate: joinDate ? new Date(joinDate) : new Date(),
        isActive: isActive !== undefined ? isActive : true,
        fees: fees || undefined
      }
    })
    
    return NextResponse.json(student, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 })
  }
}
