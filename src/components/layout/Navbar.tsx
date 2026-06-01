"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  {
    href: "/properties",
    label: "Properties",
    children: [
      { href: "/properties?category=residential", label: "Residential" },
      { href: "/properties?category=commercial", label: "Commercial" },
      { href: "/properties?category=plot", label: "Plots" },
    ],
  },
  { href: "/nri", label: "NRI" },
  { href: "/investment", label: "Investment" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border">
      <div className="container-wide">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-bold text-primary">
              Shumanya<span className="text-accent">Properties</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="relative group"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-primary/80 hover:text-primary rounded-lg hover:bg-muted transition-colors">
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 rounded-xl border border-border bg-white shadow-lg py-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-primary/80 hover:text-primary hover:bg-muted transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-primary/80 hover:text-primary rounded-lg hover:bg-muted transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a href="tel:+919990098346" className="hidden sm:flex items-center gap-2 text-primary font-medium text-sm">
              <Phone className="h-4 w-4 text-accent" />
              <span>+91 9990098346</span>
            </a>
            <Button size="sm" className="hidden md:inline-flex" asChild>
              <Link href="/contact">Enquire Now</Link>
            </Button>
            <button
              className="lg:hidden p-2 text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-16 bg-white border-b border-border transition-all duration-300 z-40",
          mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <nav className="container-wide py-4 space-y-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.href} className="space-y-1">
                <span className="block px-4 py-2.5 text-sm font-semibold text-primary">
                  {link.label}
                </span>
                <div className="pl-4 space-y-1">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-4 py-2 text-sm text-primary/70 hover:text-primary rounded-lg hover:bg-muted transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 text-sm font-medium text-primary/80 hover:text-primary rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="pt-4 border-t border-border">
            <a
              href="tel:+919990098346"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-primary"
            >
              <Phone className="h-4 w-4 text-accent" />
              +91 9990098346
            </a>
            <div className="px-4 pt-2">
              <Button className="w-full" asChild>
                <Link href="/contact">Enquire Now</Link>
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
