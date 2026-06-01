"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, ExternalLink } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"

interface Blog {
  id: string
  title: string
  slug: string
  category: string | null
  published: boolean
  featured: boolean
  createdAt: string
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([])
  const [loading, setLoading] = useState(true)

  const loadBlogs = async () => {
    try {
      const res = await fetch("/api/admin/blogs")
      if (res.ok) setBlogs(await res.json())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadBlogs() }, [])

  async function togglePublished(id: string, current: boolean) {
    await fetch("/api/admin/blogs", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, published: !current }),
    })
    loadBlogs()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Blog Posts</h1>
          <p className="text-sm text-muted-foreground">Manage blog content</p>
        </div>
        <Button asChild>
          <Link href="/admin/blogs/new">
            <Plus className="h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      <Card>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading...</div>
        ) : blogs.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No blog posts yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border text-sm text-muted-foreground">
                  <th className="p-4 font-medium">Title</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Published</th>
                  <th className="p-4 font-medium">Featured</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {blogs.map((blog) => (
                  <tr key={blog.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="p-4">
                      <p className="font-medium text-primary">{blog.title}</p>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{blog.category || "—"}</td>
                    <td className="p-4">
                      <button
                        onClick={() => togglePublished(blog.id, blog.published)}
                        className={`text-xs px-2 py-1 rounded-full font-medium ${blog.published ? "text-green-700 bg-green-50" : "text-amber-700 bg-amber-50"}`}
                      >
                        {blog.published ? "Yes" : "No"}
                      </button>
                    </td>
                    <td className="p-4">
                      {blog.featured && <Badge variant="accent" className="text-[10px]">Featured</Badge>}
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{new Date(blog.createdAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/blogs/${blog.id}`} className="text-xs text-accent hover:underline">Edit</Link>
                        <Link href={`/blog/${blog.slug}`} target="_blank" className="text-xs text-muted-foreground hover:text-primary">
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
