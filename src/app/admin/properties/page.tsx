"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Search, ExternalLink } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { formatPrice } from "@/lib/utils"

interface Property {
  id: string
  title: string
  slug: string
  price: number
  status: string
  category: string
  published: boolean
  featured: boolean
  createdAt: string
}

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then(() => {})
    loadProperties()
  }, [])

  async function loadProperties() {
    try {
      const res = await fetch("/api/admin/properties")
      if (res.ok) setProperties(await res.json())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function togglePublished(id: string, current: boolean) {
    await fetch("/api/admin/properties", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published: !current }),
    })
    loadProperties()
  }

  const filtered = properties.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  )

  const statusBadge = (status: string) => {
    const variants: Record<string, "green" | "amber" | "blue" | "accent"> = {
      READY_TO_MOVE: "green",
      UNDER_CONSTRUCTION: "amber",
      NEW_LAUNCH: "blue",
      PRE_LAUNCH: "accent",
    }
    return variants[status] || "navy"
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Properties</h1>
          <p className="text-sm text-muted-foreground">Manage your property listings</p>
        </div>
        <Button asChild>
          <Link href="/admin/properties/new">
            <Plus className="h-4 w-4" />
            Add Property
          </Link>
        </Button>
      </div>

      <Card className="p-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search properties..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent"
          />
        </div>
      </Card>

      <Card>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No properties found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-sm text-muted-foreground">
                  <th className="p-4 font-medium">Title</th>
                  <th className="p-4 font-medium">Price</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Published</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((property) => (
                  <tr key={property.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-4">
                      <p className="font-medium text-primary">{property.title}</p>
                    </td>
                    <td className="p-4 text-sm">{formatPrice(Number(property.price))}</td>
                    <td className="p-4">
                      <Badge variant={statusBadge(property.status)} className="text-[10px]">
                        {property.status.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{property.category.replace(/_/g, " ").toLowerCase()}</td>
                    <td className="p-4">
                      <button
                        onClick={() => togglePublished(property.id, property.published)}
                        className={`text-xs px-2 py-1 rounded-full font-medium ${property.published ? "text-green-700 bg-green-50" : "text-amber-700 bg-amber-50"}`}
                      >
                        {property.published ? "Yes" : "No"}
                      </button>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/properties/${property.id}`} className="text-xs text-accent hover:underline">
                          Edit
                        </Link>
                        <Link href={`/properties/${property.slug}`} target="_blank" className="text-xs text-muted-foreground hover:text-primary">
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </td>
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
