"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { Calendar, Clock, Search, ChevronDown, Tag } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Card, CardContent } from "@/components/ui/Card"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { cn, truncate } from "@/lib/utils"
import SubscribeForm from "@/components/forms/SubscribeForm"

const categories = [
  { id: "all", label: "All" },
  { id: "market-insights", label: "Market Insights" },
  { id: "nri-guide", label: "NRI Guide" },
  { id: "investment", label: "Investment" },
  { id: "property-guide", label: "Property Guide" },
  { id: "legal", label: "Legal" },
]

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  popular: boolean
}

const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "Greater Noida Real Estate: Market Trends 2026",
    slug: "greater-noida-real-estate-market-trends-2026",
    excerpt: "Discover the latest market trends shaping Greater Noida's real estate landscape in 2026, from infrastructure developments to price movements across key sectors.",
    category: "market-insights",
    author: "Rajesh Shukla",
    date: "May 28, 2026",
    readTime: "5 min read",
    popular: true,
  },
  {
    id: "b2",
    title: "Complete NRI Guide to Buying Property in Greater Noida",
    slug: "nri-guide-buying-property-greater-noida",
    excerpt: "A comprehensive guide for NRIs looking to invest in Greater Noida real estate. Learn about FEMA guidelines, repatriation rules, and tax implications.",
    category: "nri-guide",
    author: "Priya Mehta",
    date: "May 25, 2026",
    readTime: "8 min read",
    popular: true,
  },
  {
    id: "b3",
    title: "Why Jewar Airport is a Game-Changer for Property Values",
    slug: "jewar-airport-game-changer-property-values",
    excerpt: "Explore how the upcoming Jewar International Airport is driving property appreciation across Greater Noida and which sectors offer the best ROI.",
    category: "investment",
    author: "Amit Joshi",
    date: "May 22, 2026",
    readTime: "6 min read",
    popular: false,
  },
  {
    id: "b4",
    title: "Step-by-Step Property Registration Process in UP",
    slug: "property-registration-process-uttar-pradesh",
    excerpt: "Navigate the property registration process in Uttar Pradesh with confidence. From agreement to sale deed, we cover every step in detail.",
    category: "legal",
    author: "Vikram Singh",
    date: "May 18, 2026",
    readTime: "10 min read",
    popular: true,
  },
  {
    id: "b5",
    title: "Top 10 Factors to Consider Before Buying a Home",
    slug: "factors-to-consider-before-buying-home",
    excerpt: "Make an informed decision with our comprehensive checklist covering location, budget, builder reputation, legal clearances, and future growth potential.",
    category: "property-guide",
    author: "Rajesh Shukla",
    date: "May 15, 2026",
    readTime: "7 min read",
    popular: false,
  },
  {
    id: "b6",
    title: "Understanding RERA: Your Rights as a Home Buyer",
    slug: "understanding-rera-home-buyer-rights",
    excerpt: "Learn how RERA protects home buyers in India and what you need to know before signing a property agreement with any builder.",
    category: "legal",
    author: "Vikram Singh",
    date: "May 12, 2026",
    readTime: "6 min read",
    popular: false,
  },
  {
    id: "b7",
    title: "Investing in Commercial Real Estate: What You Need to Know",
    slug: "investing-commercial-real-estate-guide",
    excerpt: "Commercial real estate offers compelling returns. Understand the key differences, risks, and rewards compared to residential property investments.",
    category: "investment",
    author: "Amit Joshi",
    date: "May 8, 2026",
    readTime: "7 min read",
    popular: false,
  },
  {
    id: "b8",
    title: "A Guide to Home Loans and Financing Options in India",
    slug: "home-loan-financing-options-india",
    excerpt: "Compare home loan options from leading banks, understand interest rates, EMI calculations, and tips to improve your loan eligibility.",
    category: "property-guide",
    author: "Priya Mehta",
    date: "May 5, 2026",
    readTime: "9 min read",
    popular: false,
  },
  {
    id: "b9",
    title: "NRI Tax Guide: Investing in Indian Real Estate from Abroad",
    slug: "nri-tax-guide-indian-real-estate",
    excerpt: "Navigate the tax implications of investing in Indian real estate as an NRI. Covering TDS, capital gains, and double taxation avoidance agreements.",
    category: "nri-guide",
    author: "Vikram Singh",
    date: "May 1, 2026",
    readTime: "11 min read",
    popular: true,
  },
]

const categoryBadgeVariant: Record<string, "blue" | "amber" | "green" | "navy" | "red" | "accent"> = {
  "market-insights": "blue",
  "nri-guide": "amber",
  investment: "green",
  "property-guide": "navy",
  legal: "red",
}

const ITEMS_PER_PAGE = 6

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest")
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)

  useEffect(() => {
    document.title = "Our Blog | Shumanya Properties"
  }, [])

  const filteredPosts = useMemo(() => {
    let result = [...blogPosts]

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.author.toLowerCase().includes(query)
      )
    }

    result.sort((a, b) => {
      const dateA = new Date(a.date)
      const dateB = new Date(b.date)
      return sortOrder === "newest" ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime()
    })

    return result
  }, [selectedCategory, searchQuery, sortOrder])

  const visiblePosts = filteredPosts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredPosts.length
  const popularPosts = blogPosts.filter((p) => p.popular).slice(0, 3)

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    blogPosts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1
    })
    return counts
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, rgba(201,168,76,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(201,168,76,0.15) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="container-wide relative py-16 md:py-24">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <Badge variant="accent" className="mb-4">
              Our Blog
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Our Blog
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
              Stay informed with expert insights
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container-wide py-4 space-y-4">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search blog posts..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setVisibleCount(ITEMS_PER_PAGE)
              }}
              className="flex h-11 w-full rounded-lg border border-border bg-white pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => {
              const count = cat.id === "all" ? blogPosts.length : categoryCounts[cat.id] || 0
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id)
                    setVisibleCount(ITEMS_PER_PAGE)
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                    selectedCategory === cat.id
                      ? "bg-accent text-primary-dark shadow-sm"
                      : "bg-muted text-muted-foreground hover:bg-accent/10 hover:text-primary"
                  )}
                >
                  {cat.label}
                  <span className="text-xs opacity-60">({count})</span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Blog Content + Sidebar */}
      <section className="py-12 md:py-16">
        <div className="container-wide">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Sort & Results Count */}
              <div className="flex items-center justify-between mb-8">
                <p className="text-sm text-muted-foreground">
                  Showing {visiblePosts.length} of {filteredPosts.length} posts
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
                    className="h-9 rounded-lg border border-border bg-white px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                  </select>
                </div>
              </div>

              {filteredPosts.length === 0 ? (
                <AnimatedSection>
                  <div className="text-center py-16 max-w-lg mx-auto">
                    <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                      <Search className="h-8 w-8 text-accent" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary">No Posts Found</h2>
                    <p className="mt-3 text-muted-foreground">
                      We couldn&apos;t find any blog posts matching your search. Try different keywords or browse categories.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6"
                      onClick={() => {
                        setSearchQuery("")
                        setSelectedCategory("all")
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </AnimatedSection>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {visiblePosts.map((post, index) => (
                      <AnimatedSection key={post.id} delay={index * 0.05}>
                        <Card hover className="overflow-hidden h-full flex flex-col">
                          <Link href={`/blog/${post.slug}`} className="block">
                            <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center border-b border-border">
                              <div className="text-center">
                                <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto">
                                  <Tag className="h-6 w-6 text-accent/60" />
                                </div>
                              </div>
                            </div>
                          </Link>
                          <CardContent className="flex-1 flex flex-col pt-5">
                            <Badge
                              variant={categoryBadgeVariant[post.category] || "accent"}
                              className="w-fit mb-3"
                            >
                              {categories.find((c) => c.id === post.category)?.label || post.category}
                            </Badge>
                            <Link href={`/blog/${post.slug}`}>
                              <h3 className="text-lg font-semibold text-primary leading-snug hover:text-accent-dark transition-colors">
                                {post.title}
                              </h3>
                            </Link>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                              {truncate(post.excerpt, 120)}
                            </p>
                            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                              <span className="font-medium text-primary">{post.author}</span>
                              <div className="flex items-center gap-3">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3.5 w-3.5" />
                                  {post.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" />
                                  {post.readTime}
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </AnimatedSection>
                    ))}
                  </div>

                  {/* Load More */}
                  {hasMore && (
                    <AnimatedSection className="text-center mt-10" delay={0.1}>
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      >
                        Load More Posts
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </AnimatedSection>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:w-80 xl:w-96 shrink-0">
              <div className="space-y-8 lg:sticky lg:top-36">
                {/* Popular Posts */}
                <AnimatedSection delay={0.1}>
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-4">Popular Posts</h3>
                    <div className="space-y-4">
                      {popularPosts.map((post, i) => (
                        <Link
                          key={post.id}
                          href={`/blog/${post.slug}`}
                          className="flex gap-3 group"
                        >
                          <span className="flex-shrink-0 h-10 w-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-sm font-bold">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-primary group-hover:text-accent-dark transition-colors line-clamp-2">
                              {post.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">{post.date}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </Card>
                </AnimatedSection>

                {/* Categories */}
                <AnimatedSection delay={0.2}>
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-4">Categories</h3>
                    <div className="space-y-2">
                      {categories.filter((c) => c.id !== "all").map((cat) => {
                        const count = categoryCounts[cat.id] || 0
                        return (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategory(cat.id)
                              setVisibleCount(ITEMS_PER_PAGE)
                            }}
                            className={cn(
                              "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
                              selectedCategory === cat.id
                                ? "bg-accent/10 text-accent-dark font-medium"
                                : "text-muted-foreground hover:bg-muted hover:text-primary"
                            )}
                          >
                            <span className="flex items-center gap-2">
                              <Tag className="h-3.5 w-3.5" />
                              {cat.label}
                            </span>
                            <span className="text-xs bg-muted rounded-full px-2 py-0.5">{count}</span>
                          </button>
                        )
                      })}
                    </div>
                  </Card>
                </AnimatedSection>

                <AnimatedSection delay={0.3}>
                  <Card className="p-6 bg-gradient-to-br from-primary to-primary-dark text-white">
                    <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
                    <p className="text-sm text-white/70 mb-4">
                      Get the latest real estate insights and market updates delivered to your inbox.
                    </p>
                    <SubscribeForm variant="dark" />
                    <p className="mt-3 text-xs text-white/40">
                      No spam. Unsubscribe anytime.
                    </p>
                  </Card>
                </AnimatedSection>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom CTA - Newsletter */}
      <section className="bg-primary py-16">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <Badge variant="accent" className="mb-4">Newsletter</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Get the Latest Real Estate Insights
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Subscribe to our newsletter and stay ahead with expert market analysis, investment tips,
              and exclusive property updates delivered straight to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <SubscribeForm />
            </div>
            <p className="mt-4 text-sm text-white/50">
              Join 1,000+ subscribers. No spam, unsubscribe anytime.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
