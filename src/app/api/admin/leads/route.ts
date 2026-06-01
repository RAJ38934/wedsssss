import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      include: { activities: { orderBy: { createdAt: "desc" }, take: 1 } },
    })
    return NextResponse.json(leads)
  } catch (error) {
    console.error("Leads error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, status } = await request.json()
    const lead = await prisma.lead.update({
      where: { id },
      data: { status },
    })
    return NextResponse.json(lead)
  } catch (error) {
    console.error("Lead update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
