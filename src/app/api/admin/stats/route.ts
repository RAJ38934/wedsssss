import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const [
      totalProperties,
      publishedProperties,
      totalInquiries,
      totalLeads,
      totalMessages,
      totalBlogs,
      recentInquiries,
    ] = await Promise.all([
      prisma.property.count(),
      prisma.property.count({ where: { published: true } }),
      prisma.inquiry.count(),
      prisma.lead.count(),
      prisma.contactMessage.count(),
      prisma.blog.count({ where: { published: true } }),
      prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, phone: true, createdAt: true },
      }),
    ])

    return NextResponse.json({
      totalProperties,
      publishedProperties,
      totalInquiries,
      totalLeads,
      totalMessages,
      totalBlogs,
      recentInquiries,
    })
  } catch (error) {
    console.error("Stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
