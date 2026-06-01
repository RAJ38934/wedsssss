import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { slugify } from "@/lib/utils"

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, title: true, slug: true, category: true, published: true, featured: true, createdAt: true },
    })
    return NextResponse.json(blogs)
  } catch (error) {
    console.error("Blogs fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const slug = body.slug || slugify(body.title)

    const blog = await prisma.blog.create({
      data: {
        title: body.title,
        slug,
        content: body.content || "",
        excerpt: body.excerpt,
        coverImage: body.coverImage,
        category: body.category,
        tags: typeof body.tags === "string" ? body.tags : JSON.stringify(body.tags || []),
        published: body.published ?? false,
        featured: body.featured ?? false,
        readTime: body.readTime ? Number(body.readTime) : null,
        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
        userId: body.userId || "admin",
      },
    })

    return NextResponse.json(blog, { status: 201 })
  } catch (error) {
    console.error("Blog create error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...data } = body

    const blog = await prisma.blog.update({
      where: { id },
      data: { ...data, tags: data.tags || undefined },
    })

    return NextResponse.json(blog)
  } catch (error) {
    console.error("Blog update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
