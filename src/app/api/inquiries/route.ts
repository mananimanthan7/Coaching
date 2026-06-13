import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import { auth } from "@/auth"

export async function GET() {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const inquiries = await db.inquiries.findMany()
    return NextResponse.json(inquiries)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch inquiries" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, phone, email, city, message, courseId } = body
    
    if (!name || !phone) {
      return NextResponse.json({ error: "Name and Phone are required" }, { status: 400 })
    }
    
    const inquiry = await db.inquiries.create({
      data: {
        name,
        phone,
        email: email || null,
        city: city || "Rajkot",
        message: message || null,
        courseId: courseId || null,
        status: "NEW"
      }
    })
    
    return NextResponse.json(inquiry, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 })
  }
}
