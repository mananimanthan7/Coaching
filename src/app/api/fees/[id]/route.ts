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
    const { status, paidDate, method, receiptNo, amount, dueDate } = body
    
    const updateData: any = {}
    if (status !== undefined) updateData.status = status
    if (paidDate !== undefined) updateData.paidDate = paidDate ? new Date(paidDate) : null
    if (method !== undefined) updateData.method = method
    if (receiptNo !== undefined) updateData.receiptNo = receiptNo
    if (amount !== undefined) updateData.amount = parseFloat(amount)
    if (dueDate !== undefined) updateData.dueDate = new Date(dueDate)
    
    const fee = await db.fees.update({
      where: { id },
      data: updateData
    })
    
    return NextResponse.json(fee)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to update fee record" }, { status: 500 })
  }
}
