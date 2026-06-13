import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, password, inviteCode } = body
    
    if (!name || !email || !password || !inviteCode) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    // Validate invite code
    if (inviteCode !== "EDUTRACK_INVITE_2026") {
      return NextResponse.json({ error: "Invalid registration invite code" }, { status: 400 })
    }
    
    // Check if user already exists
    const existingUser = await db.users.findUnique({
      where: { email }
    })
    
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 400 })
    }
    
    // Hash password
    const hashedPassword = bcrypt.hashSync(password, 10)
    
    const user = await db.users.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "ADMIN"
      }
    })
    
    return NextResponse.json({ message: "User registered successfully", userId: user.id }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to register new admin" }, { status: 500 })
  }
}
