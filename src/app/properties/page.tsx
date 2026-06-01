"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X, ChevronDown, Building2, MapPin, TrendingUp, Award, Users } from "lucide-react"
import PropertyCard from "@/components/property/PropertyCard"
import { Button } from "@/components/ui/Button"
import { Select } from "@/components/ui/Select"
import { Badge } from "@/components/ui/Badge"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { PropertyCardSkeleton } from "@/components/ui/Skeleton"
import { cn } from "@/lib/utils"

const propertyTypes = [
  { value: "", label: "All Types" },
  { value: "RESIDENTIAL_APARTMENT", label: "Apartment" },
  { value: "RESIDENTIAL_VILLA", label: "Villa" },
  { value: "RESIDENTIAL_PLOT", label: "Plot" },
  { value: "COMMERCIAL_SHOP", label: "Commercial Shop" },
  { value: "COMMERCIAL_OFFICE", label: "Commercial Office" },
]

const statusOptions = [
  { value: "", label: "All Status" },
  { value: "READY_TO_MOVE", label: "Ready to Move" },
  { value: "UNDER_CONSTRUCTION", label: "Under Construction" },
  { value: "NEW_LAUNCH", label: "New Launch" },
  { value: "PRE_LAUNCH", label: "Pre-Launch" },
]

const budgetOptions = [
  { value: "", label: "Any Budget" },
  { value: "0-2000000", label: "Under ₹20 L" },
  { value: "2000000-5000000", label: "₹20 L - ₹50 L" },
  { value: "5000000-10000000", label: "₹50 L - ₹1 Cr" },
  { value: "10000000-20000000", label: "₹1 Cr - ₹2 Cr" },
  { value: "20000000-999999999", label: "₹2 Cr+" },
]

const bedroomOptions = [
  { value: "", label: "Any Bedrooms" },
  { value: "1", label: "1 BHK" },
  { value: "2", label: "2 BHK" },
  { value: "3", label: "3 BHK" },
  { value: "4", label: "4 BHK" },
  { value: "5", label: "5 BHK+" },
]

const locationOptions = [
  { value: "", label: "All Locations" },
  { value: "Tech Zone", label: "Tech Zone" },
  { value: "Pari Chowk", label: "Pari Chowk" },
  { value: "Yamuna Expressway", label: "Yamuna Expressway" },
  { value: "Near Jewar Airport", label: "Near Jewar Airport" },
  { value: "Sector 12", label: "Sector 12" },
  { value: "Omega", label: "Omega" },
  { value: "Alpha", label: "Alpha" },
  { value: "Dadri Road", label: "Dadri Road" },
]

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
]

const mockProperties = [
  {
    id: "p1",
    title: "Luxury 4BHK Villa in Tech Zone",
    slug: "luxury-4bhk-villa-tech-zone",
    shortDescription: "Premium independent villa with modern architecture in the heart of Tech Zone. Gated community with 24/7 security.",
    price: 18500000,
    status: "READY_TO_MOVE",
    category: "RESIDENTIAL_VILLA",
    bedrooms: 4,
    bathrooms: 4,
    totalArea: 3200,
    areaUnit: "sq. ft.",
    address: "Tech Zone 4",
    city: "Greater Noida",
    locality: "Tech Zone",
    images: null,
    featured: true,
  },
  {
    id: "p2",
    title: "3BHK Apartment near Pari Chowk",
    slug: "3bhk-apartment-pari-chowk",
    shortDescription: "Spacious 3BHK apartment with excellent connectivity and modern amenities including swimming pool and gym.",
    price: 6500000,
    status: "NEW_LAUNCH",
    category: "RESIDENTIAL_APARTMENT",
    bedrooms: 3,
    bathrooms: 2,
    totalArea: 1500,
    areaUnit: "sq. ft.",
    address: "Sector Alpha 1",
    city: "Greater Noida",
    locality: "Pari Chowk",
    images: null,
    featured: false,
  },
  {
    id: "p3",
    title: "2BHK Budget Apartment in Sector 12",
    slug: "2bhk-budget-apartment-sector-12",
    shortDescription: "Affordable 2BHK apartment perfect for small families. Close to reputed schools and shopping complexes.",
    price: 3500000,
    status: "UNDER_CONSTRUCTION",
    category: "RESIDENTIAL_APARTMENT",
    bedrooms: 2,
    bathrooms: 2,
    totalArea: 1100,
    areaUnit: "sq. ft.",
    address: "Sector 12",
    city: "Greater Noida",
    locality: "Sector 12",
    images: null,
    featured: false,
  },
  {
    id: "p4",
    title: "Commercial Shop on Yamuna Expressway",
    slug: "commercial-shop-yamuna-expressway",
    shortDescription: "High-visibility commercial shop on Yamuna Expressway with excellent foot traffic and growing business hub.",
    price: 4800000,
    status: "READY_TO_MOVE",
    category: "COMMERCIAL_SHOP",
    bedrooms: null,
    bathrooms: 1,
    totalArea: 450,
    areaUnit: "sq. ft.",
    address: "Yamuna Expressway",
    city: "Greater Noida",
    locality: "Yamuna Expressway",
    images: null,
    featured: true,
  },
  {
    id: "p5",
    title: "Residential Plot near Jewar Airport",
    slug: "residential-plot-jewar-airport",
    shortDescription: "Prime investment opportunity in a pre-launch residential plot near Jewar International Airport. High appreciation potential.",
    price: 2800000,
    status: "PRE_LAUNCH",
    category: "RESIDENTIAL_PLOT",
    bedrooms: null,
    bathrooms: null,
    totalArea: 800,
    areaUnit: "sq. ft.",
    address: "Sector 22",
    city: "Greater Noida",
    locality: "Near Jewar Airport",
    images: null,
    featured: false,
  },
  {
    id: "p6",
    title: "Penthouse 4BHK with Terrace Garden",
    slug: "penthouse-4bhk-terrace-garden",
    shortDescription: "Exclusive penthouse with private terrace garden, panoramic city views, and premium European fittings.",
    price: 25000000,
    status: "NEW_LAUNCH",
    category: "RESIDENTIAL_APARTMENT",
    bedrooms: 4,
    bathrooms: 3,
    totalArea: 2800,
    areaUnit: "sq. ft.",
    address: "Sector Omega 1",
    city: "Greater Noida",
    locality: "Omega",
    images: null,
    featured: true,
  },
  {
    id: "p7",
    title: "Commercial Office Space in Tech Zone",
    slug: "commercial-office-tech-zone",
    shortDescription: "Fully furnished commercial office space in prime Tech Zone location. Ideal for startups and growing businesses.",
    price: 12000000,
    status: "READY_TO_MOVE",
    category: "COMMERCIAL_OFFICE",
    bedrooms: null,
    bathrooms: 2,
    totalArea: 1200,
    areaUnit: "sq. ft.",
    address: "Tech Zone 2",
    city: "Greater Noida",
    locality: "Tech Zone",
    images: null,
    featured: false,
  },
  {
    id: "p8",
    title: "3BHK Duplex Villa in Sector 15",
    slug: "3bhk-duplex-villa-sector-15",
    shortDescription: "Modern duplex villa with premium finishes, under construction with possession in 12 months.",
    price: 9200000,
    status: "UNDER_CONSTRUCTION",
    category: "RESIDENTIAL_VILLA",
    bedrooms: 3,
    bathrooms: 3,
    totalArea: 2000,
    areaUnit: "sq. ft.",
    address: "Sector 15",
    city: "Greater Noida",
    locality: "Sector 15",
    images: null,
    featured: false,
  },
  {
    id: "p9",
    title: "1BHK Studio Apartment for Professionals",
    slug: "1bhk-studio-apartment-professionals",
    shortDescription: "Compact and efficient studio apartment ideal for working professionals near the IT and business hub.",
    price: 1500000,
    status: "READY_TO_MOVE",
    category: "RESIDENTIAL_APARTMENT",
    bedrooms: 1,
    bathrooms: 1,
    totalArea: 450,
    areaUnit: "sq. ft.",
    address: "Sector 4",
    city: "Greater Noida",
    locality: "Sector 4",
    images: null,
    featured: false,
  },
  {
    id: "p10",
    title: "Commercial Showroom in Alpha Belt",
    slug: "commercial-showroom-alpha-belt",
    shortDescription: "Spacious showroom in the bustling Alpha commercial district with high visibility and foot traffic.",
    price: 7500000,
    status: "UNDER_CONSTRUCTION",
    category: "COMMERCIAL_SHOP",
    bedrooms: null,
    bathrooms: 2,
    totalArea: 900,
    areaUnit: "sq. ft.",
    address: "Alpha Commercial Belt",
    city: "Greater Noida",
    locality: "Alpha",
    images: null,
    featured: false,
  },
  {
    id: "p11",
    title: "5BHK Luxury Villa with Pool",
    slug: "5bhk-luxury-villa-pool",
    shortDescription: "Pre-launch offer on a sprawling 5BHK luxury villa with private swimming pool and landscaped garden.",
    price: 35000000,
    status: "PRE_LAUNCH",
    category: "RESIDENTIAL_VILLA",
    bedrooms: 5,
    bathrooms: 5,
    totalArea: 4500,
    areaUnit: "sq. ft.",
    address: "Sector 25",
    city: "Greater Noida",
    locality: "Sector 25",
    images: null,
    featured: true,
  },
  {
    id: "p12",
    title: "Commercial Plot on Dadri Road",
    slug: "commercial-plot-dadri-road",
    shortDescription: "Prime commercial plot on Dadri Road with excellent accessibility and high appreciation potential.",
    price: 5500000,
    status: "NEW_LAUNCH",
    category: "RESIDENTIAL_PLOT",
    bedrooms: null,
    bathrooms: null,
    totalArea: 1500,
    areaUnit: "sq. ft.",
    address: "Dadri Road",
    city: "Greater Noida",
    locality: "Dadri Road",
    images: null,
    featured: false,
  },
]

const ITEMS_PER_PAGE = 6

export default function PropertiesPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)

  const [filters, setFilters] = useState({
    propertyType: "",
    status: "",
    budget: "",
    bedrooms: "",
    location: "",
    search: "",
  })

  const [sortBy, setSortBy] = useState("newest")

  useEffect(() => {
    document.title = "Properties in Greater Noida | Shumanya Properties"
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredProperties = useMemo(() => {
    let result = [...mockProperties]

    if (filters.propertyType) {
      result = result.filter((p) => p.category === filters.propertyType)
    }
    if (filters.status) {
      result = result.filter((p) => p.status === filters.status)
    }
    if (filters.budget) {
      const [minStr, maxStr] = filters.budget.split("-")
      const min = Number(minStr)
      const max = Number(maxStr)
      result = result.filter((p) => p.price >= min && p.price <= max)
    }
    if (filters.bedrooms) {
      const bedCount = Number(filters.bedrooms)
      if (bedCount >= 5) {
        result = result.filter((p) => p.bedrooms != null && p.bedrooms >= 5)
      } else {
        result = result.filter((p) => p.bedrooms === bedCount)
      }
    }
    if (filters.location) {
      result = result.filter((p) => p.locality === filters.location)
    }
    if (filters.search) {
      const query = filters.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.shortDescription?.toLowerCase().includes(query) ||
          p.address.toLowerCase().includes(query) ||
          p.city.toLowerCase().includes(query) ||
          p.locality?.toLowerCase().includes(query)
      )
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      default:
        result.sort((a, b) => {
          const idOrder = mockProperties.map((p) => p.id)
          return idOrder.indexOf(a.id) - idOrder.indexOf(b.id)
        })
    }

    return result
  }, [filters, sortBy])

  const clearFilters = () => {
    setFilters({
      propertyType: "",
      status: "",
      budget: "",
      bedrooms: "",
      location: "",
      search: "",
    })
  }

  const hasActiveFilters = Object.values(filters).some((v) => v !== "")
  const visibleProperties = filteredProperties.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProperties.length

  const updateFilter = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <div className="bg-primary py-16 md:py-24">
          <div className="container-wide text-center">
            <div className="h-10 w-3/4 bg-white/10 rounded-lg animate-pulse mx-auto" />
            <div className="h-5 w-1/2 bg-white/10 rounded-lg animate-pulse mx-auto mt-4" />
          </div>
        </div>
        <section className="py-12 md:py-16">
          <div className="container-wide">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <PropertyCardSkeleton key={i} />
              ))}
            </div>
          </div>
        </section>
      </div>
    )
  }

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
              Explore Properties
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Properties in Greater Noida
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
              Discover premium residential and commercial properties in the fastest-growing real estate
              destination near Jewar International Airport.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/60">
              <span className="flex items-center gap-2 text-sm">
                <Building2 className="h-4 w-4 text-accent" /> 200+ Properties
              </span>
              <span className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-accent" /> Prime Locations
              </span>
              <span className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-accent" /> High ROI Areas
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container-wide">
          <div className="py-3 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground hidden sm:block">
              {filteredProperties.length}{" "}
              {filteredProperties.length === 1 ? "property" : "properties"} found
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="sm:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {showFilters ? "Hide Filters" : "Filters"}
            </Button>
            <div className="flex items-center gap-3 ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 rounded-lg border border-border bg-white px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className={cn(
              "pb-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7",
              showFilters ? "block" : "hidden sm:grid"
            )}
          >
            <Select
              options={propertyTypes}
              placeholder="All Types"
              value={filters.propertyType}
              onChange={(e) => updateFilter("propertyType", e.target.value)}
            />
            <Select
              options={statusOptions}
              placeholder="All Status"
              value={filters.status}
              onChange={(e) => updateFilter("status", e.target.value)}
            />
            <Select
              options={budgetOptions}
              placeholder="Any Budget"
              value={filters.budget}
              onChange={(e) => updateFilter("budget", e.target.value)}
            />
            <Select
              options={bedroomOptions}
              placeholder="Any Bedrooms"
              value={filters.bedrooms}
              onChange={(e) => updateFilter("bedrooms", e.target.value)}
            />
            <Select
              options={locationOptions}
              placeholder="All Locations"
              value={filters.location}
              onChange={(e) => updateFilter("location", e.target.value)}
            />
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search properties..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
                className="flex h-11 w-full rounded-lg border border-border bg-white pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
              />
            </div>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="h-11">
                <X className="h-4 w-4" />
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12 md:py-16">
        <div className="container-wide">
          {filteredProperties.length === 0 ? (
            <AnimatedSection>
              <div className="text-center py-16 md:py-24 max-w-lg mx-auto">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <Search className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-primary">No Properties Found</h2>
                <p className="mt-3 text-muted-foreground">
                  We couldn&apos;t find any properties matching your current filters. Try adjusting
                  your search criteria or contact us for personalized assistance.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {hasActiveFilters && (
                    <Button variant="outline" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  )}
                  <Button asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          ) : (
            <>
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.1 } },
                }}
              >
                {visibleProperties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
                    }}
                  >
                    <PropertyCard property={property as any} />
                  </motion.div>
                ))}
              </motion.div>

              {/* Results summary */}
              <p className="text-sm text-muted-foreground text-center mt-6">
                Showing {visibleProperties.length} of {filteredProperties.length} properties
              </p>

              {/* Load More */}
              {hasMore && (
                <div className="mt-8 text-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                  >
                    Load More Properties
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary py-16">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="h-5 w-5 text-accent" />
              <Badge variant="accent">Expert Assistance</Badge>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Need Help Finding the Right Property?
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Our expert team has in-depth knowledge of Greater Noida&apos;s real estate market.
              Let us help you find the perfect property that matches your needs and budget.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Consultation</Link>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="tel:+919990098346">Call +91 9990098346</a>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/50 text-sm">
              <span className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-accent" /> 10+ Years Experience
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-accent" /> 500+ Happy Clients
              </span>
              <span className="flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-accent" /> Best Market Rates
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
