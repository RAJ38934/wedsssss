import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(messages)
  } catch (error) {
    console.error("Messages fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, isRead } = await request.json()
    await prisma.contactMessage.update({ where: { id }, data: { isRead } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Message update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
