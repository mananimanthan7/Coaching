import { db } from "@/lib/db"
import { NextResponse } from "next/server"
import { auth } from "@/auth"

export async function GET() {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const fees = await db.fees.findMany()
    return NextResponse.json(fees)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch fees" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const body = await req.json()
    const { studentId, amount, dueDate, status, paidDate, method, receiptNo } = body
    
    if (!studentId || amount === undefined || !dueDate) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }
    
    const fee = await db.fees.create({
      data: {
        studentId,
        amount: parseFloat(amount),
        dueDate: new Date(dueDate),
        status: status || "PENDING",
        paidDate: paidDate ? new Date(paidDate) : null,
        method: method || null,
        receiptNo: receiptNo || null
      }
    })
    
    return NextResponse.json(fee, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to create fee record" }, { status: 500 })
  }
}
