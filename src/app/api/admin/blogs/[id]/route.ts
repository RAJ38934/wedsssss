import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const blog = await prisma.blog.findUnique({ where: { id } })
    if (!blog) return NextResponse.json({ error: "Blog not found" }, { status: 404 })
    return NextResponse.json(blog)
  } catch (error) {
    console.error("Blog fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const blog = await prisma.blog.update({ where: { id }, data: body })
    return NextResponse.json(blog)
  } catch (error) {
    console.error("Blog update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.blog.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Blog delete error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
