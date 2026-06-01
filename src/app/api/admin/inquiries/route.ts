import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      include: { property: { select: { title: true } } },
    })
    return NextResponse.json(inquiries)
  } catch (error) {
    console.error("Inquiries fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
