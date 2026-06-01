import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "shumanya-properties-secret-key-change-in-production"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("admin_token")?.value

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; name: string; email: string; role: string }

    return NextResponse.json({ authenticated: true, user: decoded })
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 })
  }
}
