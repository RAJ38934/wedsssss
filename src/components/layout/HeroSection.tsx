"use client"

import { useState } from "react"
import { Search, MapPin, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/Button"
import Link from "next/link"

const propertyTypes = [
  { value: "", label: "All Properties" },
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "plot", label: "Plot" },
  { value: "commercial", label: "Commercial" },
  { value: "farmhouse", label: "Farmhouse" },
]

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [propertyType, setPropertyType] = useState("")

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary z-0" />
      <div className="absolute inset-0 opacity-10 z-0">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, rgba(201, 168, 76, 0.3) 0%, transparent 50%), radial-gradient(circle at 75% 30%, rgba(201, 168, 76, 0.15) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="container-wide relative z-10 py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-accent text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Jewar Airport Opening June 15, 2026
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Your Dream Property in{" "}
            <span className="text-accent">Greater Noida</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
            Discover premium residential and commercial properties near Jewar International Airport.
            Expert guidance, transparent deals, and the perfect investment for your future.
          </p>

          <div className="mt-10 bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-white/20">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                <input
                  type="text"
                  placeholder="Search by location, project name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full md:w-48 h-12 pl-4 pr-10 rounded-xl bg-white/10 border border-white/20 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  {propertyTypes.map((t) => (
                    <option key={t.value} value={t.value} className="text-primary">
                      {t.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50 pointer-events-none" />
              </div>
              <Button size="lg" className="md:w-auto" asChild>
                <Link href="/properties">Search Properties</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            {[
              { value: "500+", label: "Properties" },
              { value: "1,000+", label: "Happy Clients" },
              { value: "10+", label: "Years Experience" },
              { value: "50+", label: "Projects" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-accent">{stat.value}</div>
                <div className="text-sm text-white/60 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
