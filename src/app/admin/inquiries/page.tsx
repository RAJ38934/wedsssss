"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

interface Inquiry {
  id: string
  name: string
  email: string | null
  phone: string
  message: string | null
  createdAt: string
  property: { title: string } | null
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/admin/inquiries").then(async (res) => {
      if (res.ok) setInquiries(await res.json())
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Inquiries</h1>
        <p className="text-sm text-muted-foreground">Property inquiries from website visitors</p>
      </div>

      <Card>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading...</div>
        ) : inquiries.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No inquiries yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-sm text-muted-foreground">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">Email</th>
                  <th className="p-4 font-medium">Property</th>
                  <th className="p-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <tr key={inq.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-4 font-medium text-primary">{inq.name}</td>
                    <td className="p-4 text-sm">{inq.phone}</td>
                    <td className="p-4 text-sm text-muted-foreground">{inq.email || "—"}</td>
                    <td className="p-4 text-sm text-muted-foreground">{inq.property?.title || "—"}</td>
                    <td className="p-4 text-sm text-muted-foreground">{new Date(inq.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
