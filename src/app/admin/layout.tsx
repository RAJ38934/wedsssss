"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import {
  Building2, LayoutDashboard, Home, FileText, MessageSquare, Users, PhoneCall,
  LogOut, Menu, X, ChevronDown, Settings
} from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: string
}

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/properties", label: "Properties", icon: Home },
  { href: "/admin/blogs", label: "Blog Posts", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/messages", label: "Messages", icon: PhoneCall },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    fetch("/api/admin/login/check")
      .then(async (res) => {
        if (!res.ok) {
          router.push("/admin/login")
          return
        }
        const data = await res.json()
        setUser(data.user)
      })
      .catch(() => router.push("/admin/login"))
      .finally(() => setLoading(false))
  }, [router])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.push("/admin/login")
  }

  if (pathname === "/admin/login") {
    return <>{children}</>
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted">
        <div className="h-10 w-10 rounded-full border-4 border-accent/20 border-t-accent animate-spin" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-muted flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-accent" />
            <div>
              <p className="font-semibold text-sm">Shumanya</p>
              <p className="text-[10px] text-white/60">Admin Panel</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            const active = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? "bg-white/10 text-accent font-medium" : "text-white/70 hover:text-white hover:bg-white/5"}`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="text-sm text-white/70">
              <p className="font-medium text-white">{user.name}</p>
              <p className="text-xs text-white/50 capitalize">{user.role.toLowerCase()}</p>
            </div>
            <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors" title="Logout">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-border px-4 lg:px-6 h-16 flex items-center gap-4 sticky top-0 z-40">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-primary">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors" target="_blank">
            View Site
          </Link>
        </header>
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
