import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, email, message, propertyTitle, propertyType, visitDate } = body

    if (!name || !phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 })
    }

    await prisma.inquiry.create({
      data: {
        name,
        phone,
        email: email || null,
        message: message || null,
        visitDate: visitDate ? new Date(visitDate) : null,
      },
    })

    return NextResponse.json({ success: true, message: "Thank you for your inquiry. Our team will contact you shortly." })
  } catch (error) {
    console.error("Inquiry API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
