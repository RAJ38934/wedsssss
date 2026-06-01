import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { slugify } from "@/lib/utils"

export async function GET() {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true, title: true, slug: true, price: true,
        status: true, category: true, published: true,
        featured: true, createdAt: true,
      },
    })
    return NextResponse.json(properties)
  } catch (error) {
    console.error("Properties fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const slug = body.slug || slugify(body.title)

    const existing = await prisma.property.findUnique({ where: { slug } })
    if (existing) {
      return NextResponse.json({ error: "A property with this slug already exists" }, { status: 400 })
    }

    const property = await prisma.property.create({
      data: {
        title: body.title,
        slug,
        description: body.description || "",
        shortDescription: body.shortDescription,
        price: Number(body.price),
        originalPrice: body.originalPrice ? Number(body.originalPrice) : null,
        status: body.status || "UNDER_CONSTRUCTION",
        category: body.category || "RESIDENTIAL_APARTMENT",
        bedrooms: body.bedrooms ? Number(body.bedrooms) : null,
        bathrooms: body.bathrooms ? Number(body.bathrooms) : null,
        totalArea: body.totalArea ? Number(body.totalArea) : null,
        address: body.address || "",
        locality: body.locality,
        amenities: typeof body.amenities === "string" ? body.amenities : JSON.stringify(body.amenities || []),
        images: typeof body.images === "string" ? body.images : JSON.stringify(body.images || []),
        userId: body.userId || "admin",
        published: body.published ?? false,
        featured: body.featured ?? false,
      },
    })

    return NextResponse.json(property, { status: 201 })
  } catch (error) {
    console.error("Property create error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...data } = body

    const updateData = { ...data }
    if (data.price) updateData.price = Number(data.price)
    if (data.originalPrice) updateData.originalPrice = Number(data.originalPrice)
    if (data.amenities) updateData.amenities = typeof data.amenities === "string" ? data.amenities : JSON.stringify(data.amenities)
    if (data.images) updateData.images = typeof data.images === "string" ? data.images : JSON.stringify(data.images)

    const property = await prisma.property.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(property)
  } catch (error) {
    console.error("Property update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
