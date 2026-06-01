"use client"

import { useState, useEffect, use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Bed, Bath, Maximize, MapPin, Building2, Calendar, Check, Share2, Heart,
  ArrowLeft, Phone, MessageCircle, Clock, Ruler, Landmark, Wifi, ParkingCircle,
  Dumbbell, Droplets, TreePine, Shield, Home, Store, Warehouse,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Card, CardContent } from "@/components/ui/Card"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import InquiryForm from "@/components/forms/InquiryForm"
import { cn, formatPrice, generateMeta } from "@/lib/utils"
import PropertyCard from "@/components/property/PropertyCard"

interface NearbyPlace {
  name: string
  distance: string
  icon: keyof typeof nearbyIcons
}

interface FloorPlan {
  label: string
  area: string
  gradient: string
}

interface Property {
  id: string
  title: string
  slug: string
  description: string
  shortDescription: string
  price: number
  originalPrice: number | null
  status: string
  category: string
  featured: boolean
  bedrooms: number | null
  bathrooms: number | null
  balconies: number | null
  totalArea: number | null
  areaUnit: string
  carpetArea: number | null
  superBuiltupArea: number | null
  possessionDate: string
  reraNumber: string
  address: string
  city: string
  locality: string | null
  amenities: string[]
  nearbyPlaces: NearbyPlace[]
  images: { id: number; label: string; gradient: string }[]
  youtubeUrl: string | null
  virtualTourUrl: string | null
  features: string[]
  floorPlan: FloorPlan | null
}

const properties: Property[] = [
  {
    id: "p1",
    title: "Luxury 4BHK Villa in Tech Zone",
    slug: "luxury-4bhk-villa-tech-zone",
    shortDescription:
      "Premium independent villa with modern architecture in the heart of Tech Zone. Gated community with 24/7 security.",
    description:
      "Experience unparalleled luxury in this stunning 4BHK independent villa located in the prestigious Tech Zone of Greater Noida. Spread across 3200 sq. ft., this meticulously designed home features premium Italian marble flooring, modular kitchen with branded appliances, spacious bedrooms with attached bathrooms, and a private garden. The gated community offers 24/7 security, dedicated parking for two cars, and access to world-class amenities. With its proximity to the IT hub, reputed educational institutions, and healthcare facilities, this villa presents an exceptional lifestyle opportunity for discerning homebuyers.",
    price: 18500000,
    originalPrice: 21000000,
    status: "READY_TO_MOVE",
    category: "RESIDENTIAL_VILLA",
    featured: true,
    bedrooms: 4,
    bathrooms: 4,
    balconies: 3,
    totalArea: 3200,
    areaUnit: "sq. ft.",
    carpetArea: 2450,
    superBuiltupArea: 3200,
    possessionDate: "Immediate",
    reraNumber: "UPRERAPRJ123456",
    address: "Tech Zone 4, Greater Noida",
    city: "Greater Noida",
    locality: "Tech Zone",
    amenities: ["Swimming Pool", "Gym", "Garden", "Club House", "Kids Play Area", "Jogging Track", "Security", "Power Backup", "Parking", "Rain Water Harvesting"],
    nearbyPlaces: [
      { name: "City Square Mall", distance: "1.2 km", icon: "Store" },
      { name: "Metro Station", distance: "0.8 km", icon: "Landmark" },
      { name: "Fortis Hospital", distance: "2.1 km", icon: "Landmark" },
      { name: "DPS School", distance: "1.5 km", icon: "Building2" },
    ],
    images: [
      { id: 1, label: "Front View", gradient: "from-blue-900/80 to-indigo-800/80" },
      { id: 2, label: "Living Room", gradient: "from-amber-800/80 to-orange-800/80" },
      { id: 3, label: "Master Bedroom", gradient: "from-emerald-800/80 to-teal-800/80" },
      { id: 4, label: "Kitchen", gradient: "from-rose-800/80 to-pink-800/80" },
      { id: 5, label: "Garden", gradient: "from-green-800/80 to-lime-800/80" },
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=example1",
    virtualTourUrl: null,
    features: [
      "Italian marble flooring throughout",
      "Modular kitchen with chimney",
      "Jacuzzi in master bathroom",
      "Home automation system",
      "Double-height living room",
      "Private terrace garden",
      "Servant quarters",
      "Visitor parking",
    ],
    floorPlan: { label: "Ground Floor", area: "1600 sq. ft.", gradient: "from-slate-100 to-slate-200" },
  },
  {
    id: "p2",
    title: "3BHK Apartment near Pari Chowk",
    slug: "3bhk-apartment-pari-chowk",
    shortDescription:
      "Spacious 3BHK apartment with excellent connectivity and modern amenities including swimming pool and gym.",
    description:
      "Discover modern living in this beautifully designed 3BHK apartment situated near the iconic Pari Chowk in Greater Noida. The apartment boasts a spacious layout with large windows allowing ample natural light, vitrified tile flooring, and fully modular kitchen. Residents enjoy access to a swimming pool, fully equipped gymnasium, landscaped gardens, and dedicated play areas for children. The location offers unparalleled connectivity to Noida, Delhi, and the upcoming Jewar International Airport, making it an ideal choice for families and working professionals alike.",
    price: 6500000,
    originalPrice: 7200000,
    status: "NEW_LAUNCH",
    category: "RESIDENTIAL_APARTMENT",
    featured: false,
    bedrooms: 3,
    bathrooms: 2,
    balconies: 2,
    totalArea: 1500,
    areaUnit: "sq. ft.",
    carpetArea: 1150,
    superBuiltupArea: 1500,
    possessionDate: "Dec 2026",
    reraNumber: "UPRERAPRJ789012",
    address: "Sector Alpha 1, Greater Noida",
    city: "Greater Noida",
    locality: "Pari Chowk",
    amenities: ["Swimming Pool", "Gym", "Garden", "Kids Play Area", "Security", "Power Backup", "Parking", "Community Hall"],
    nearbyPlaces: [
      { name: "Pari Chowk Metro", distance: "0.5 km", icon: "Landmark" },
      { name: "DLF Mall", distance: "2.0 km", icon: "Store" },
      { name: "Sharda Hospital", distance: "1.8 km", icon: "Landmark" },
      { name: "Amity University", distance: "3.5 km", icon: "Building2" },
    ],
    images: [
      { id: 1, label: "Building View", gradient: "from-indigo-900/80 to-purple-900/80" },
      { id: 2, label: "Living Room", gradient: "from-amber-800/80 to-yellow-800/80" },
      { id: 3, label: "Bedroom", gradient: "from-cyan-800/80 to-blue-800/80" },
      { id: 4, label: "Balcony View", gradient: "from-teal-800/80 to-emerald-800/80" },
    ],
    youtubeUrl: null,
    virtualTourUrl: "https://example.com/virtual-tour/3bhk-pari-chowk",
    features: [
      "Vitrified tiles flooring",
      "Modular kitchen",
      "Geyser in all bathrooms",
      "Intercom facility",
      "Lift access",
      "Visitor parking",
    ],
    floorPlan: { label: "2D Layout", area: "1500 sq. ft.", gradient: "from-slate-100 to-gray-200" },
  },
  {
    id: "p3",
    title: "2BHK Budget Apartment in Sector 12",
    slug: "2bhk-budget-apartment-sector-12",
    shortDescription:
      "Affordable 2BHK apartment perfect for small families. Close to reputed schools and shopping complexes.",
    description:
      "An excellent opportunity for first-time homebuyers and small families. This well-planned 2BHK apartment in Sector 12 offers comfortable living at an affordable price. The property features a practical layout with ample storage space, well-ventilated rooms, and a compact modular kitchen. Located in a well-established neighborhood, it enjoys close proximity to reputed schools, hospitals, shopping complexes, and public transport. With its budget-friendly pricing and ready-to-move status, this apartment represents exceptional value in Greater Noida's real estate market.",
    price: 3500000,
    originalPrice: null,
    status: "UNDER_CONSTRUCTION",
    category: "RESIDENTIAL_APARTMENT",
    featured: false,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    totalArea: 1100,
    areaUnit: "sq. ft.",
    carpetArea: 850,
    superBuiltupArea: 1100,
    possessionDate: "Jun 2027",
    reraNumber: "UPRERAPRJ345678",
    address: "Sector 12, Greater Noida",
    city: "Greater Noida",
    locality: "Sector 12",
    amenities: ["Garden", "Kids Play Area", "Security", "Parking", "Community Hall"],
    nearbyPlaces: [
      { name: "Sector 12 Market", distance: "0.3 km", icon: "Store" },
      { name: "Government School", distance: "0.6 km", icon: "Building2" },
      { name: "City Hospital", distance: "1.0 km", icon: "Landmark" },
      { name: "Bus Stand", distance: "0.4 km", icon: "Landmark" },
    ],
    images: [
      { id: 1, label: "Project View", gradient: "from-slate-800/80 to-gray-900/80" },
      { id: 2, label: "Living Area", gradient: "from-stone-800/80 to-neutral-800/80" },
      { id: 3, label: "Bedroom", gradient: "from-zinc-800/80 to-slate-800/80" },
    ],
    youtubeUrl: null,
    virtualTourUrl: null,
    features: [
      "Vitrified tiles in living room",
      "Ceramic tiles in bedrooms",
      "Powder-coated windows",
      "Concealed electrical wiring",
      "Provision for AC",
    ],
    floorPlan: null,
  },
  {
    id: "p4",
    title: "Commercial Shop on Yamuna Expressway",
    slug: "commercial-shop-yamuna-expressway",
    shortDescription:
      "High-visibility commercial shop on Yamuna Expressway with excellent foot traffic and growing business hub.",
    description:
      "Prime commercial shop located on the prestigious Yamuna Expressway, offering exceptional visibility and foot traffic. This ready-to-move property is part of a thriving commercial complex that houses leading brands, restaurants, and service providers. With a 450 sq. ft. carpet area, the shop features a modern facade, ample storage space, and dedicated parking. The Yamuna Expressway corridor is experiencing exponential growth driven by the Jewar International Airport development, making this an ideal investment for retail businesses, showrooms, or food outlets seeking to capitalize on the region's rapid urbanization.",
    price: 4800000,
    originalPrice: 5500000,
    status: "READY_TO_MOVE",
    category: "COMMERCIAL_SHOP",
    featured: true,
    bedrooms: null,
    bathrooms: 1,
    balconies: null,
    totalArea: 450,
    areaUnit: "sq. ft.",
    carpetArea: 380,
    superBuiltupArea: 450,
    possessionDate: "Immediate",
    reraNumber: "UPRERAPRJ901234",
    address: "Yamuna Expressway, Greater Noida",
    city: "Greater Noida",
    locality: "Yamuna Expressway",
    amenities: ["Parking", "Security", "Power Backup", "CCTV", "Waste Disposal"],
    nearbyPlaces: [
      { name: "Jewar Airport", distance: "8 km", icon: "Landmark" },
      { name: "Yamuna Expressway Toll", distance: "0.5 km", icon: "Landmark" },
      { name: "Petrol Pump", distance: "0.3 km", icon: "Store" },
      { name: "Industrial Area", distance: "2 km", icon: "Building2" },
    ],
    images: [
      { id: 1, label: "Shop Front", gradient: "from-red-900/80 to-rose-900/80" },
      { id: 2, label: "Interior", gradient: "from-orange-900/80 to-amber-900/80" },
      { id: 3, label: "Location View", gradient: "from-yellow-900/80 to-amber-800/80" },
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=example2",
    virtualTourUrl: null,
    features: [
      "Glass facade with signage space",
      "False ceiling with LED lighting",
      "Washroom attached",
      "Shutter door with wheel cover",
      "Three-phase power connection",
      "Loading & unloading area",
    ],
    floorPlan: { label: "Floor Layout", area: "450 sq. ft.", gradient: "from-stone-100 to-stone-200" },
  },
  {
    id: "p5",
    title: "Residential Plot near Jewar Airport",
    slug: "residential-plot-jewar-airport",
    shortDescription:
      "Prime investment opportunity in a pre-launch residential plot near Jewar International Airport. High appreciation potential.",
    description:
      "Secure your future with this exceptional investment opportunity in a pre-launch residential plot located in the rapidly developing corridor near Jewar International Airport. The 800 sq. ft. plot offers a clear title, legal approvals, and is part of a gated plotted development with wide roads, underground drainage, and street lighting. With the Jewar Airport poised to become Asia's largest airport, property values in this corridor are expected to appreciate significantly. This plot is ideal for building your dream home or as a long-term investment with exceptional ROI potential.",
    price: 2800000,
    originalPrice: null,
    status: "PRE_LAUNCH",
    category: "RESIDENTIAL_PLOT",
    featured: false,
    bedrooms: null,
    bathrooms: null,
    balconies: null,
    totalArea: 800,
    areaUnit: "sq. ft.",
    carpetArea: 800,
    superBuiltupArea: null,
    possessionDate: "Jan 2027",
    reraNumber: "UPRERAPRJ567890",
    address: "Sector 22, Greater Noida",
    city: "Greater Noida",
    locality: "Near Jewar Airport",
    amenities: ["Parking", "Security", "Street Lighting", "Underground Drainage", "Wide Roads"],
    nearbyPlaces: [
      { name: "Jewar Airport Site", distance: "5 km", icon: "Landmark" },
      { name: "Yamuna Expressway", distance: "2.5 km", icon: "Landmark" },
      { name: "Proposed Metro Station", distance: "1 km", icon: "Landmark" },
      { name: "School (Proposed)", distance: "0.5 km", icon: "Building2" },
    ],
    images: [
      { id: 1, label: "Site View", gradient: "from-lime-900/80 to-green-900/80" },
      { id: 2, label: "Master Plan", gradient: "from-emerald-900/80 to-teal-900/80" },
      { id: 3, label: "Location Map", gradient: "from-cyan-900/80 to-sky-900/80" },
      { id: 4, label: "Surroundings", gradient: "from-blue-900/80 to-indigo-900/80" },
    ],
    youtubeUrl: null,
    virtualTourUrl: null,
    features: [
      "Clear title and legal approvals",
      "Boundary wall with gate",
      "Wide 40 ft approach road",
      "Underground sewerage system",
      "Street lights with solar panels",
      "24/7 security with CCTV",
    ],
    floorPlan: null,
  },
  {
    id: "p6",
    title: "Penthouse 4BHK with Terrace Garden",
    slug: "penthouse-4bhk-terrace-garden",
    shortDescription:
      "Exclusive penthouse with private terrace garden, panoramic city views, and premium European fittings.",
    description:
      "A rare offering in Greater Noida's real estate landscape — a sprawling 4BHK penthouse occupying the entire top floor with a private 600 sq. ft. terrace garden. This residence redefines luxury living with floor-to-ceiling windows offering panoramic views of the city skyline, imported European marble flooring, a state-of-the-art modular kitchen with German appliances, and designer bathrooms with Rain shower fixtures. The private terrace garden features automated irrigation, mood lighting, and ample space for outdoor entertaining. Every detail of this penthouse has been crafted to offer an unmatched living experience for the most discerning buyer.",
    price: 25000000,
    originalPrice: 28500000,
    status: "NEW_LAUNCH",
    category: "RESIDENTIAL_APARTMENT",
    featured: true,
    bedrooms: 4,
    bathrooms: 3,
    balconies: 2,
    totalArea: 2800,
    areaUnit: "sq. ft.",
    carpetArea: 2100,
    superBuiltupArea: 2800,
    possessionDate: "Mar 2027",
    reraNumber: "UPRERAPRJ112233",
    address: "Sector Omega 1, Greater Noida",
    city: "Greater Noida",
    locality: "Omega",
    amenities: ["Swimming Pool", "Gym", "Garden", "Club House", "Kids Play Area", "Jogging Track", "Security", "Power Backup", "Parking", "Spa", "Sauna", "Rooftop Lounge"],
    nearbyPlaces: [
      { name: "Omega Market", distance: "0.5 km", icon: "Store" },
      { name: "International School", distance: "1.0 km", icon: "Building2" },
      { name: "Hospital", distance: "1.5 km", icon: "Landmark" },
      { name: "Golf Course", distance: "3.0 km", icon: "TreePine" },
    ],
    images: [
      { id: 1, label: "Penthouse View", gradient: "from-violet-900/80 to-purple-900/80" },
      { id: 2, label: "Living Room", gradient: "from-fuchsia-800/80 to-pink-900/80" },
      { id: 3, label: "Master Bedroom", gradient: "from-rose-900/80 to-red-900/80" },
      { id: 4, label: "Terrace Garden", gradient: "from-green-900/80 to-emerald-900/80" },
      { id: 5, label: "Dining Area", gradient: "from-amber-900/80 to-orange-900/80" },
      { id: 6, label: "Bathroom", gradient: "from-slate-800/80 to-gray-900/80" },
    ],
    youtubeUrl: "https://www.youtube.com/watch?v=example3",
    virtualTourUrl: "https://example.com/virtual-tour/penthouse-omega",
    features: [
      "European marble flooring",
      "German modular kitchen",
      "Smart home automation",
      "Private terrace with irrigation",
      "Floor-to-ceiling windows",
      "Walk-in wardrobe in master",
      "Rain shower in all bathrooms",
      "Central air conditioning",
    ],
    floorPlan: { label: "Penthouse Layout", area: "2800 sq. ft.", gradient: "from-gray-100 to-slate-200" },
  },
]

const statusLabels: Record<string, string> = {
  READY_TO_MOVE: "Ready to Move",
  UNDER_CONSTRUCTION: "Under Construction",
  NEW_LAUNCH: "New Launch",
  PRE_LAUNCH: "Pre-Launch",
}

const statusVariants: Record<string, "green" | "amber" | "blue" | "red"> = {
  READY_TO_MOVE: "green",
  UNDER_CONSTRUCTION: "amber",
  NEW_LAUNCH: "blue",
  PRE_LAUNCH: "red",
}

const categoryLabels: Record<string, string> = {
  RESIDENTIAL_APARTMENT: "Apartment",
  RESIDENTIAL_VILLA: "Villa",
  RESIDENTIAL_PLOT: "Plot",
  COMMERCIAL_SHOP: "Commercial Shop",
  COMMERCIAL_OFFICE: "Commercial Office",
}

const amenityIcons: Record<string, React.ElementType> = {
  "Swimming Pool": Droplets,
  Gym: Dumbbell,
  Garden: TreePine,
  "Club House": Home,
  "Kids Play Area": Check,
  "Jogging Track": Ruler,
  Security: Shield,
  "Power Backup": Check,
  Parking: ParkingCircle,
  "Rain Water Harvesting": Check,
  "Community Hall": Home,
  "Waste Disposal": Check,
  CCTV: Shield,
  "Street Lighting": Check,
  "Underground Drainage": Check,
  "Wide Roads": Check,
  Spa: Check,
  Sauna: Check,
  "Rooftop Lounge": Home,
  "Wi-Fi": Wifi,
  "Air Conditioning": Check,
  "Visitor Parking": ParkingCircle,
}

const nearbyIcons: Record<string, React.ElementType> = {
  Landmark: Landmark,
  Store: Store,
  Building2: Building2,
  TreePine: TreePine,
}

function formatPriceShort(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
  return formatPrice(price)
}

function calculateEMI(principal: number, rate: number = 8.5, months: number = 240): number {
  const monthlyRate = rate / 12 / 100
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)
  return Math.round(emi)
}

export default function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [activeImage, setActiveImage] = useState(0)
  const [liked, setLiked] = useState(false)

  const property = properties.find((p) => p.slug === slug)
  if (!property) {
    notFound()
    return
  }

  const relatedProperties = properties
    .filter((p) => p.slug !== slug && (p.category === property.category || p.city === property.city))
    .slice(0, 3)

  const emi = calculateEMI(property.price)
  const discount = property.originalPrice ? Math.round((1 - property.price / property.originalPrice) * 100) : 0

  useEffect(() => {
    document.title = `${property.title} | Shumanya Properties`
  }, [property.title])

  function handleShare() {
    const p = property
    if (!p) return
    if (navigator.share) {
      navigator.share({ title: p.title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="min-h-screen">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: property.title,
            description: property.description,
            image: property.images.map((_, i) => `https://shumanyaproperties.com/properties/${property.slug}/image-${i + 1}.jpg`),
            offers: {
              "@type": "Offer",
              price: property.price,
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
              url: `https://shumanyaproperties.com/properties/${property.slug}`,
            },
            category: categoryLabels[property.category] || property.category,
            brand: {
              "@type": "Brand",
              name: "Shumanya Properties",
            },
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="bg-muted border-b border-border">
        <div className="container-wide py-3">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-accent transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate max-w-[200px]">{property.title}</span>
          </nav>
        </div>
      </div>

      <div className="container-wide py-6 lg:py-8">
        {/* Back link */}
        <Link
          href="/properties"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-6 -ml-2")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>

        <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-8">
          {/* Main Content */}
          <div className="space-y-10">
            {/* Image Gallery */}
            <AnimatedSection>
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-xl aspect-[16/9] bg-gradient-to-br shadow-lg">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${property.images[activeImage]?.gradient} transition-all duration-500`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 className="h-20 w-20 text-white/30" />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-lg">
                    {property.images[activeImage]?.label}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-lg">
                    {activeImage + 1} / {property.images.length}
                  </div>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {property.images.map((img, i) => (
                    <button
                      key={img.id}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        "relative shrink-0 w-24 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200",
                        i === activeImage
                          ? "border-accent shadow-md ring-1 ring-accent"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${img.gradient}`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-white/40" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Status Badges */}
            <AnimatedSection delay={0.1}>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant={statusVariants[property.status] || "navy"} className="text-sm px-3 py-1">
                  {statusLabels[property.status] || property.status}
                </Badge>
                <Badge variant="navy" className="text-sm px-3 py-1">
                  {categoryLabels[property.category] || property.category}
                </Badge>
                {property.featured && <Badge variant="accent" className="text-sm px-3 py-1">Featured</Badge>}
                {property.reraNumber && (
                  <Badge variant="outline" className="text-sm px-3 py-1">
                    RERA: {property.reraNumber}
                  </Badge>
                )}
              </div>
            </AnimatedSection>

            {/* Title & Location */}
            <AnimatedSection delay={0.15}>
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-primary leading-tight">
                  {property.title}
                </h1>
                <p className="flex items-center gap-1.5 mt-3 text-muted-foreground">
                  <MapPin className="h-5 w-5 shrink-0 text-accent" />
                  <span>
                    {property.locality && `${property.locality}, `}{property.address}, {property.city}
                  </span>
                </p>
              </div>
            </AnimatedSection>

            {/* Price */}
            <AnimatedSection delay={0.2}>
              <Card className="bg-gradient-to-r from-primary to-primary-light border-none">
                <CardContent className="py-6">
                  <div className="flex flex-wrap items-end gap-4">
                    <div>
                      <p className="text-sm text-white/60 mb-1">Price</p>
                      <div className="flex items-center gap-3">
                        <span className="text-3xl lg:text-4xl font-bold text-accent">
                          {formatPrice(property.price)}
                        </span>
                        {property.originalPrice && (
                          <>
                            <span className="text-lg text-white/50 line-through">
                              {formatPrice(property.originalPrice)}
                            </span>
                            <Badge variant="green" className="text-sm">
                              {discount}% Off
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-sm ml-auto">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      EMI ₹{emi.toLocaleString("en-IN")}/mo
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Key Details Row */}
            <AnimatedSection delay={0.25}>
              <Card>
                <CardContent className="py-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {property.bedrooms && (
                      <div className="flex flex-col items-center text-center">
                        <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                          <Bed className="h-6 w-6 text-accent" />
                        </div>
                        <span className="text-lg font-bold text-primary">{property.bedrooms} BHK</span>
                        <span className="text-xs text-muted-foreground">Bedrooms</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="flex flex-col items-center text-center">
                        <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                          <Bath className="h-6 w-6 text-accent" />
                        </div>
                        <span className="text-lg font-bold text-primary">{property.bathrooms}</span>
                        <span className="text-xs text-muted-foreground">Bathrooms</span>
                      </div>
                    )}
                    {property.totalArea && (
                      <div className="flex flex-col items-center text-center">
                        <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                          <Maximize className="h-6 w-6 text-accent" />
                        </div>
                        <span className="text-lg font-bold text-primary">
                          {property.totalArea.toLocaleString("en-IN")} {property.areaUnit}
                        </span>
                        <span className="text-xs text-muted-foreground">Total Area</span>
                      </div>
                    )}
                    <div className="flex flex-col items-center text-center">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                        <Calendar className="h-6 w-6 text-accent" />
                      </div>
                      <span className="text-lg font-bold text-primary">{property.possessionDate}</span>
                      <span className="text-xs text-muted-foreground">Possession</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Quick Info (Carpet / Super Built-up / Balconies) */}
            {(property.carpetArea || property.superBuiltupArea || property.balconies) && (
              <AnimatedSection delay={0.3}>
                <div className="flex flex-wrap gap-6 text-sm">
                  {property.carpetArea && (
                    <div className="flex items-center gap-2">
                      <Ruler className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">Carpet Area:</span>
                      <span className="font-medium text-primary">{property.carpetArea.toLocaleString("en-IN")} {property.areaUnit}</span>
                    </div>
                  )}
                  {property.superBuiltupArea && (
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">Super Built-up:</span>
                      <span className="font-medium text-primary">{property.superBuiltupArea.toLocaleString("en-IN")} {property.areaUnit}</span>
                    </div>
                  )}
                  {property.balconies && (
                    <div className="flex items-center gap-2">
                      <Home className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">Balconies:</span>
                      <span className="font-medium text-primary">{property.balconies}</span>
                    </div>
                  )}
                </div>
              </AnimatedSection>
            )}

            {/* Description */}
            <AnimatedSection delay={0.35} className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">About This Property</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </AnimatedSection>

            {/* Features */}
            {property.features.length > 0 && (
              <AnimatedSection delay={0.4}>
                <h2 className="text-2xl font-bold text-primary mb-5">Key Features</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5 text-accent" />
                      </div>
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            )}

            {/* Amenities Grid */}
            {property.amenities.length > 0 && (
              <AnimatedSection delay={0.45}>
                <h2 className="text-2xl font-bold text-primary mb-5">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {property.amenities.map((amenity, i) => {
                    const Icon = amenityIcons[amenity] || Check
                    return (
                      <Card key={i} className="bg-muted/50 border-none">
                        <CardContent className="py-4 flex flex-col items-center text-center gap-2">
                          <Icon className="h-6 w-6 text-accent" />
                          <span className="text-sm font-medium text-primary">{amenity}</span>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </AnimatedSection>
            )}

            {/* Floor Plan */}
            {property.floorPlan && (
              <AnimatedSection delay={0.5}>
                <h2 className="text-2xl font-bold text-primary mb-5">Floor Plan</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-primary">{property.floorPlan.label}</h3>
                        <p className="text-sm text-muted-foreground">{property.floorPlan.area}</p>
                      </div>
                      <Badge variant="accent">{property.floorPlan.label}</Badge>
                    </div>
                    <div
                      className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${property.floorPlan.gradient} flex items-center justify-center border border-border`}
                    >
                      <div className="text-center">
                        <Building2 className="h-12 w-12 text-muted-foreground/40 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Floor Plan Illustration</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            )}

            {/* Location / Nearby Places */}
            <AnimatedSection delay={0.55}>
              <h2 className="text-2xl font-bold text-primary mb-5">Location & Nearby Places</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="aspect-[16/9] rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center mb-6">
                    <div className="text-center">
                      <MapPin className="h-10 w-10 text-accent/60 mx-auto mb-2" />
                      <p className="text-white/60 text-sm">{property.address}</p>
                      <p className="text-accent text-sm font-medium">{property.city}</p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {property.nearbyPlaces.map((place, i) => {
                      const Icon = nearbyIcons[place.icon] || Landmark
                      return (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <p className="font-medium text-primary text-sm">{place.name}</p>
                            <p className="text-xs text-muted-foreground">{place.distance}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Virtual Tour / YouTube */}
            {(property.youtubeUrl || property.virtualTourUrl) && (
              <AnimatedSection delay={0.6}>
                <h2 className="text-2xl font-bold text-primary mb-5">Virtual Tour</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="aspect-video rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center">
                        <div className="h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                          <Building2 className="h-8 w-8 text-accent" />
                        </div>
                        <p className="text-white font-medium">
                          {property.virtualTourUrl ? "360° Virtual Tour Available" : "Video Tour Available"}
                        </p>
                        <p className="text-white/50 text-sm mt-1">
                          Click to explore this property virtually
                        </p>
                        <div className="mt-4 flex justify-center gap-3">
                          {property.virtualTourUrl && (
                            <a
                              href={property.virtualTourUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
                            >
                              <Building2 className="h-4 w-4" />
                              Virtual Tour
                            </a>
                          )}
                          {property.youtubeUrl && (
                            <a
                              href={property.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cn(buttonVariants({ variant: "white", size: "sm" }))}
                            >
                              <MessageCircle className="h-4 w-4" />
                              Watch Video
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            )}

            {/* Enquiry Form Section */}
            <AnimatedSection delay={0.65}>
              <div className="lg:hidden">
                <Card className="border-accent/20">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold text-primary mb-1">Interested in this property?</h2>
                    <p className="text-sm text-muted-foreground mb-5">
                      Fill out the form and our team will get back to you shortly.
                    </p>
                    <InquiryForm propertyTitle={property.title} />
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>

            {/* Share */}
            <AnimatedSection delay={0.7}>
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <span className="text-sm font-medium text-primary">Share this property:</span>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLiked(!liked)}
                  className={liked ? "text-red-500" : ""}
                >
                  <Heart className={cn("h-4 w-4", liked && "fill-current")} />
                  {liked ? "Saved" : "Save"}
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <a href={`tel:+919990098346`}>
                    <Phone className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>
              </div>
            </AnimatedSection>

            {/* Related Properties */}
            {relatedProperties.length > 0 && (
              <AnimatedSection delay={0.75}>
                <h2 className="text-2xl font-bold text-primary mb-6">Similar Properties</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProperties.map((p) => (
                    <PropertyCard key={p.id} property={p as any} />
                  ))}
                </div>
              </AnimatedSection>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-primary mb-1">Interested in this property?</h3>
                  <p className="text-sm text-muted-foreground mb-5">
                    Fill out the form and our team will get back to you shortly.
                  </p>
                  <InquiryForm propertyTitle={property.title} />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-primary">Contact Agent</h3>
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">Shumanya Properties</p>
                      <p className="text-xs text-muted-foreground">Real Estate Consultant</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full" variant="primary" asChild>
                      <a href="tel:+919990098346">
                        <Phone className="h-4 w-4" />
                        Call +91 9990098346
                      </a>
                    </Button>
                    <Button className="w-full" variant="outline" asChild>
                      <a
                        href={`https://wa.me/919990098346?text=${encodeURIComponent(`Hi, I'm interested in ${property.title}. Please share more details.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
