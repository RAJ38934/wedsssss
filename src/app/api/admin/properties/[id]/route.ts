import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const property = await prisma.property.findUnique({ where: { id } })
    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }
    return NextResponse.json(property)
  } catch (error) {
    console.error("Property fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()

    const updateData = { ...body }
    if (body.price) updateData.price = Number(body.price)
    if (body.originalPrice) updateData.originalPrice = Number(body.originalPrice)
    if (body.amenities !== undefined) updateData.amenities = typeof body.amenities === "string" ? body.amenities : JSON.stringify(body.amenities)
    if (body.images !== undefined) updateData.images = typeof body.images === "string" ? body.images : JSON.stringify(body.images)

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

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.property.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Property delete error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
