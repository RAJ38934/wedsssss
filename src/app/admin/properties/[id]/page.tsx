"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Select } from "@/components/ui/Select"
import { Card } from "@/components/ui/Card"

export default function EditPropertyPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [form, setForm] = useState({
    title: "", slug: "", description: "", shortDescription: "",
    price: "", originalPrice: "", status: "UNDER_CONSTRUCTION",
    category: "RESIDENTIAL_APARTMENT", bedrooms: "", bathrooms: "",
    totalArea: "", address: "", locality: "", amenities: "",
    published: false, featured: false,
  })

  useEffect(() => {
    fetch(`/api/admin/properties/${id}`).then(async (res) => {
      if (res.ok) {
        const data = await res.json()
        setForm({
          title: data.title || "",
          slug: data.slug || "",
          description: data.description || "",
          shortDescription: data.shortDescription || "",
          price: String(data.price || ""),
          originalPrice: String(data.originalPrice || ""),
          status: data.status || "UNDER_CONSTRUCTION",
          category: data.category || "RESIDENTIAL_APARTMENT",
          bedrooms: String(data.bedrooms || ""),
          bathrooms: String(data.bathrooms || ""),
          totalArea: String(data.totalArea || ""),
          address: data.address || "",
          locality: data.locality || "",
          amenities: (() => { try { const a = typeof data.amenities === "string" ? JSON.parse(data.amenities) : (data.amenities || []); return Array.isArray(a) ? a.join(", ") : String(a) } catch { return "" } })(),
          published: data.published || false,
          featured: data.featured || false,
        })
      }
      setFetching(false)
    }).catch(() => setFetching(false))
  }, [id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value
    setForm((prev) => ({ ...prev, [e.target.name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/properties/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
          bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
          bathrooms: form.bathrooms ? Number(form.bathrooms) : null,
          totalArea: form.totalArea ? Number(form.totalArea) : null,
          amenities: JSON.stringify(form.amenities.split(",").map((a) => a.trim()).filter(Boolean)),
        }),
      })
      if (res.ok) router.push("/admin/properties")
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this property?")) return
    await fetch(`/api/admin/properties/${id}`, { method: "DELETE" })
    router.push("/admin/properties")
  }

  if (fetching) return <div className="text-center py-8 text-muted-foreground">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-primary">Edit Property</h1>
            <p className="text-sm text-muted-foreground">{form.title}</p>
          </div>
        </div>
        <Button variant="danger" size="sm" onClick={handleDelete}>
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            <Input label="Title *" name="title" value={form.title} onChange={handleChange} required />
            <Input label="Slug" name="slug" value={form.slug} onChange={handleChange} />
          </div>
          <Textarea label="Description" name="description" value={form.description} onChange={handleChange} rows={5} />
          <Textarea label="Short Description" name="shortDescription" value={form.shortDescription} onChange={handleChange} rows={2} />
          <div className="grid md:grid-cols-3 gap-5">
            <Input label="Price (₹)" type="number" name="price" value={form.price} onChange={handleChange} required />
            <Input label="Original Price (₹)" type="number" name="originalPrice" value={form.originalPrice} onChange={handleChange} />
            <Select label="Status" name="status" value={form.status} onChange={handleChange} options={[
              { value: "READY_TO_MOVE", label: "Ready to Move" },
              { value: "UNDER_CONSTRUCTION", label: "Under Construction" },
              { value: "NEW_LAUNCH", label: "New Launch" },
              { value: "PRE_LAUNCH", label: "Pre Launch" },
            ]} />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <Select label="Category" name="category" value={form.category} onChange={handleChange} options={[
              { value: "RESIDENTIAL_APARTMENT", label: "Residential Apartment" },
              { value: "RESIDENTIAL_VILLA", label: "Residential Villa" },
              { value: "RESIDENTIAL_PLOT", label: "Residential Plot" },
              { value: "COMMERCIAL_OFFICE", label: "Commercial Office" },
              { value: "COMMERCIAL_SHOP", label: "Commercial Shop" },
              { value: "COMMERCIAL_SHOWROOM", label: "Commercial Showroom" },
              { value: "FARMHOUSE", label: "Farmhouse" },
              { value: "PLOT", label: "Plot" },
            ]} />
            <Input label="Bedrooms" type="number" name="bedrooms" value={form.bedrooms} onChange={handleChange} />
            <Input label="Bathrooms" type="number" name="bathrooms" value={form.bathrooms} onChange={handleChange} />
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <Input label="Total Area (sq.ft.)" type="number" name="totalArea" value={form.totalArea} onChange={handleChange} />
            <Input label="Address" name="address" value={form.address} onChange={handleChange} />
          </div>
          <Input label="Amenities (comma separated)" name="amenities" value={form.amenities} onChange={handleChange} />
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="rounded border-border" />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="rounded border-border" />
              Featured
            </label>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" loading={loading}>
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
