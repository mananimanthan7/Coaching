import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import { auth } from "@/auth"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const all = searchParams.get("all") === "true"
    
    let whereClause: any = { isActive: true }
    if (all) {
      const session = await auth()
      if (session) {
        whereClause = {}
      }
    }
    
    const courses = await db.courses.findMany({
      where: whereClause
    })
    return NextResponse.json(courses)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const body = await req.json()
    const { title, slug, description, duration, fees, category, isActive } = body
    
    if (!title || !slug || !description || !duration || fees === undefined || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    const course = await db.courses.create({
      data: {
        title,
        slug,
        description,
        duration,
        fees: parseFloat(fees),
        category,
        isActive: isActive !== undefined ? isActive : true
      }
    })
    
    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 })
  }
}
