"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Card } from "@/components/ui/Card"

export default function EditBlogPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [form, setForm] = useState({
    title: "", slug: "", content: "", excerpt: "",
    category: "", tags: "", coverImage: "",
    readTime: "", metaTitle: "", metaDescription: "",
    published: false,
  })

  useEffect(() => {
    fetch(`/api/admin/blogs/${id}`).then(async (res) => {
      if (res.ok) {
        const data = await res.json()
        setForm({
          title: data.title || "",
          slug: data.slug || "",
          content: data.content || "",
          excerpt: data.excerpt || "",
          category: data.category || "",
          tags: (data.tags || []).join(", "),
          coverImage: data.coverImage || "",
          readTime: String(data.readTime || ""),
          metaTitle: data.metaTitle || "",
          metaDescription: data.metaDescription || "",
          published: data.published || false,
        })
      }
      setFetching(false)
    }).catch(() => setFetching(false))
  }, [id])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value
    setForm((prev) => ({ ...prev, [e.target.name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
          readTime: form.readTime ? Number(form.readTime) : null,
        }),
      })
      if (res.ok) router.push("/admin/blogs")
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm("Delete this blog post?")) return
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" })
    router.push("/admin/blogs")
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
            <h1 className="text-2xl font-bold text-primary">Edit Blog Post</h1>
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
          <Textarea label="Content (Markdown)" name="content" value={form.content} onChange={handleChange} rows={12} required />
          <Textarea label="Excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} rows={2} />
          <div className="grid md:grid-cols-3 gap-5">
            <Input label="Category" name="category" value={form.category} onChange={handleChange} />
            <Input label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} />
            <Input label="Read Time (min)" type="number" name="readTime" value={form.readTime} onChange={handleChange} />
          </div>
          <Input label="Cover Image URL" name="coverImage" value={form.coverImage} onChange={handleChange} />
          <Input label="Meta Title" name="metaTitle" value={form.metaTitle} onChange={handleChange} />
          <Textarea label="Meta Description" name="metaDescription" value={form.metaDescription} onChange={handleChange} rows={2} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="rounded border-border" />
            Published
          </label>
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
