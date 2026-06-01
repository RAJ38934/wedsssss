"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

interface Lead {
  id: string
  name: string
  phone: string
  email: string | null
  source: string
  status: string
  createdAt: string
}

const statusColors: Record<string, "green" | "amber" | "blue" | "accent" | "navy" | "red" | "purple"> = {
  NEW: "blue",
  CONTACTED: "amber",
  VISIT_SCHEDULED: "accent",
  VISIT_DONE: "purple",
  INTERESTED: "green",
  NEGOTIATION: "navy",
  BOOKED: "green",
  CLOSED: "green",
  LOST: "red",
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)

  const loadLeads = async () => {
    try {
      const res = await fetch("/api/admin/leads")
      if (res.ok) setLeads(await res.json())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadLeads() }, [])

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    loadLeads()
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Leads</h1>
        <p className="text-sm text-muted-foreground">Track and manage sales leads</p>
      </div>

      <Card>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading...</div>
        ) : leads.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No leads yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-sm text-muted-foreground">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Phone</th>
                  <th className="p-4 font-medium">Source</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-4 font-medium text-primary">{lead.name}</td>
                    <td className="p-4 text-sm">{lead.phone}</td>
                    <td className="p-4 text-sm text-muted-foreground">{lead.source}</td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className="text-xs px-2 py-1 rounded-lg border border-border bg-white text-primary font-medium focus:outline-none focus:ring-2 focus:ring-accent/20"
                      >
                        {["NEW", "CONTACTED", "VISIT_SCHEDULED", "VISIT_DONE", "INTERESTED", "NEGOTIATION", "BOOKED", "CLOSED", "LOST"].map((s) => (
                          <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{new Date(lead.createdAt).toLocaleDateString()}</td>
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
