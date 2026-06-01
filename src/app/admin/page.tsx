"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Building2, Home, FileText, MessageSquare, Users, PhoneCall, ArrowUpRight } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

interface Stats {
  totalProperties: number
  publishedProperties: number
  totalInquiries: number
  totalLeads: number
  totalMessages: number
  totalBlogs: number
  recentInquiries: { id: string; name: string; phone: string; createdAt: string }[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch("/api/admin/stats").then(async (res) => {
      if (res.ok) setStats(await res.json())
    })
  }, [])

  const cards = [
    { label: "Total Properties", value: stats?.totalProperties ?? "...", icon: Building2, href: "/admin/properties", color: "text-accent" },
    { label: "Published", value: stats?.publishedProperties ?? "...", icon: Home, href: "/admin/properties", color: "text-green-500" },
    { label: "Inquiries", value: stats?.totalInquiries ?? "...", icon: MessageSquare, href: "/admin/inquiries", color: "text-blue-500" },
    { label: "Leads", value: stats?.totalLeads ?? "...", icon: Users, href: "/admin/leads", color: "text-purple-500" },
    { label: "Messages", value: stats?.totalMessages ?? "...", icon: PhoneCall, href: "/admin/messages", color: "text-amber-500" },
    { label: "Blog Posts", value: stats?.totalBlogs ?? "...", icon: FileText, href: "/admin/blogs", color: "text-rose-500" },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your property portal</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link key={card.label} href={card.href}>
              <Card className="p-5 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between">
                  <Icon className={`h-8 w-8 ${card.color}`} />
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-3 text-2xl font-bold text-primary">{card.value}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
              </Card>
            </Link>
          )
        })}
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-primary mb-4">Recent Inquiries</h2>
        {stats?.recentInquiries && stats.recentInquiries.length > 0 ? (
          <div className="space-y-3">
            {stats.recentInquiries.map((inq) => (
              <div key={inq.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-primary">{inq.name}</p>
                  <p className="text-sm text-muted-foreground">{inq.phone}</p>
                </div>
                <span className="text-xs text-muted-foreground">{new Date(inq.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No inquiries yet.</p>
        )}
      </Card>
    </div>
  )
}
