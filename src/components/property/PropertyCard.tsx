"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Bed, Bath, Maximize, MapPin, Home } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { formatPrice, cn } from "@/lib/utils"

interface PropertyCardProps {
  property: {
    id: string
    title: string
    slug: string
    shortDescription?: string | null
    price: number
    status: string
    category: string
    bedrooms?: number | null
    bathrooms?: number | null
    totalArea?: number | null
    areaUnit: string
    address: string
    city: string
    locality?: string | null
    images?: any
    featured?: boolean
  }
  className?: string
}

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

export default function PropertyCard({ property, className }: PropertyCardProps) {
  const [imgError, setImgError] = useState(false)

  let images: string[] = []
  try { images = typeof property.images === "string" ? JSON.parse(property.images) : (property.images || []) } catch {}
  const imageUrl = !imgError && images.length > 0 ? images[0] : null

  return (
    <Card hover className={cn("group overflow-hidden", className)}>
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Home className="h-12 w-12 text-accent/40" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge variant={statusVariants[property.status] || "navy"}>
            {statusLabels[property.status] || property.status}
          </Badge>
          {property.featured && <Badge variant="accent">Featured</Badge>}
        </div>
      </div>
      <CardContent className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-primary line-clamp-1">
            {property.title}
          </h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {property.locality ? `${property.locality}, ` : ""}
            {property.city}
          </p>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {property.shortDescription}
        </p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {property.bedrooms && (
            <span className="flex items-center gap-1">
              <Bed className="h-4 w-4" /> {property.bedrooms} BHK
            </span>
          )}
          {property.bathrooms && (
            <span className="flex items-center gap-1">
              <Bath className="h-4 w-4" /> {property.bathrooms}
            </span>
          )}
          {property.totalArea && (
            <span className="flex items-center gap-1">
              <Maximize className="h-4 w-4" /> {Number(property.totalArea).toLocaleString("en-IN")}{" "}
              {property.areaUnit}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xl font-bold text-primary">
            {formatPrice(Number(property.price))}
          </span>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/properties/${property.slug}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
