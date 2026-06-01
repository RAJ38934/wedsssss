"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Card } from "@/components/ui/Card"

export default function NewBlogPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: "", slug: "", content: "", excerpt: "",
    category: "", tags: "", coverImage: "",
    readTime: "", metaTitle: "", metaDescription: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
          readTime: form.readTime ? Number(form.readTime) : null,
          published: true,
        }),
      })
      if (res.ok) router.push("/admin/blogs")
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-primary">New Blog Post</h1>
          <p className="text-sm text-muted-foreground">Create a new blog post</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-5">
            <Input label="Title *" name="title" value={form.title} onChange={handleChange} required />
            <Input label="Slug" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated" />
          </div>
          <Textarea label="Content * (Markdown)" name="content" value={form.content} onChange={handleChange} rows={12} required />
          <Textarea label="Excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} rows={2} />
          <div className="grid md:grid-cols-3 gap-5">
            <Input label="Category" name="category" value={form.category} onChange={handleChange} />
            <Input label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} />
            <Input label="Read Time (min)" type="number" name="readTime" value={form.readTime} onChange={handleChange} />
          </div>
          <Input label="Cover Image URL" name="coverImage" value={form.coverImage} onChange={handleChange} />
          <Input label="Meta Title" name="metaTitle" value={form.metaTitle} onChange={handleChange} />
          <Textarea label="Meta Description" name="metaDescription" value={form.metaDescription} onChange={handleChange} rows={2} />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit" loading={loading}>
              <Save className="h-4 w-4" />
              Create Post
            </Button>
          </div>
        </Card>
      </form>
    </div>
  )
}
