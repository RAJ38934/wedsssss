import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} L`
  }
  if (price >= 1000) {
    return `₹${(price / 1000).toFixed(1)} K`
  }
  return `₹${price.toLocaleString("en-IN")}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trimEnd() + "..."
}

export function generateMeta(title: string, description: string, path: string) {
  return {
    title: `${title} | Shumanya Properties`,
    description,
    openGraph: {
      title: `${title} | Shumanya Properties`,
      description,
      url: `https://shumanyaproperties.com${path}`,
      siteName: "Shumanya Properties",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Shumanya Properties`,
      description,
    },
    alternates: {
      canonical: `https://shumanyaproperties.com${path}`,
    },
  }
}
