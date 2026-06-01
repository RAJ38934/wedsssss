declare module "next" {
  namespace MetadataRoute {
    type Sitemap = Array<{ url: string; lastModified?: Date; changeFrequency?: string; priority?: number }>
    type Robots = { rules: Array<{ userAgent: string; allow?: string; disallow?: string[] }>; sitemap: string }
  }
  import React from "react"
  export type Metadata = {
    title?: string | { default: string; template?: string }
    description?: string
    keywords?: string[]
    metadataBase?: URL
    openGraph?: Record<string, string | undefined>
    twitter?: Record<string, string | boolean | undefined>
    robots?: Record<string, boolean | undefined>
    alternates?: Record<string, string | undefined>
  }
  export type NextConfig = Record<string, unknown>
}

declare module "next/link" {
  import React from "react"
  const Link: React.ComponentType<{ href: string; children?: React.ReactNode; className?: string; prefetch?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>>
  export default Link
}

declare module "next/image" {
  import React from "react"
  const Image: React.ComponentType<{ src: string; alt: string; width?: number; height?: number; fill?: boolean; priority?: boolean; sizes?: string; className?: string } & React.ImgHTMLAttributes<HTMLImageElement>>
  export default Image
}

declare module "next/font/google" {
  import React from "react"
  interface FontOptions { variable?: string; subsets?: string[]; weight?: string | string[]; display?: string }
  interface FontResult { className: string; style: React.CSSProperties; variable: string }
  export function Geist(options?: FontOptions): FontResult
  export function Geist_Mono(options?: FontOptions): FontResult
}

declare module "next/server" {
  import React from "react"
  export class NextRequest extends Request { cookies: Map<string, string>; nextUrl: URL; ip?: string; geo?: { city?: string; country?: string; region?: string } }
  export class NextResponse extends Response { static json(body: unknown, init?: ResponseInit): Response; static redirect(url: string | URL, status?: number): Response }
}

declare module "next/server.js" {
  import { NextRequest, NextResponse } from "next/server"
  export type { NextRequest, NextResponse }
}

declare module "next/dynamic" {
  import React from "react"
  interface DynamicOptions { ssr?: boolean; loading?: React.ComponentType }
  function dynamic<T>(loader: () => Promise<{ default: React.ComponentType<T> }>, options?: DynamicOptions): React.ComponentType<T>
  export default dynamic
}

declare module "next/headers" {
  export function cookies(): Promise<{ get(name: string): { value: string } | undefined; set(name: string, value: string, options?: Record<string, unknown>): void; delete(name: string): void }>
}

declare module "next/types.js" {
  import React from "react"
  export type LayoutParams = { children?: React.ReactNode }
  export type ResolvingMetadata = () => Promise<Record<string, unknown>>
  export type ResolvingViewport = () => Promise<Record<string, unknown>>
}

declare module "next/navigation" {
  export function notFound(): never
  export function redirect(url: string): never
  export function usePathname(): string
  export function useRouter(): { push: (url: string) => void; replace: (url: string) => void; back: () => void }
  export function useSearchParams(): URLSearchParams
  export function useParams<T = Record<string, string>>(): T
}

declare module "jsonwebtoken" {
  export function sign(payload: Record<string, unknown>, secret: string, options?: { expiresIn?: string | number }): string
  export function verify(token: string, secret: string): Record<string, unknown>
}

declare module "lucide-react" {
  import React from "react"
  type Icon = React.ComponentType<React.SVGAttributes<SVGSVGElement>>
  export const Search: Icon
  export const MapPin: Icon
  export const ChevronDown: Icon
  export const Menu: Icon
  export const X: Icon
  export const Phone: Icon
  export const Mail: Icon
  export const MessageCircle: Icon
  export const Bed: Icon
  export const Bath: Icon
  export const Maximize: Icon
  export const Building2: Icon
  export const Shield: Icon
  export const Handshake: Icon
  export const TrendingUp: Icon
  export const Clock: Icon
  export const Award: Icon
  export const Send: Icon
  export const SlidersHorizontal: Icon
  export const Users: Icon
  export const Calendar: Icon
  export const Check: Icon
  export const Share2: Icon
  export const Heart: Icon
  export const ArrowLeft: Icon
  export const Ruler: Icon
  export const Landmark: Icon
  export const Wifi: Icon
  export const ParkingCircle: Icon
  export const Dumbbell: Icon
  export const Droplets: Icon
  export const TreePine: Icon
  export const Home: Icon
  export const Store: Icon
  export const Warehouse: Icon
  export const User: Icon
  export const Tag: Icon
  export const Target: Icon
  export const Eye: Icon
  export const CheckCircle: Icon
  export const FileText: Icon
  export const Headphones: Icon
  export const Scale: Icon
  export const Receipt: Icon
  export const Bell: Icon
  export const Plane: Icon
  export const Truck: Icon
  export const Calculator: Icon
  export const BarChart3: Icon
  export const Download: Icon
  export const ArrowUpRight: Icon
  export const ArrowRight: Icon
  export const LayoutDashboard: Icon
  export const MessageSquare: Icon
  export const PhoneCall: Icon
  export const LogOut: Icon
  export const Settings: Icon
  export const Save: Icon
  export const Trash2: Icon
  export const Plus: Icon
  export const ExternalLink: Icon
  export const AlertTriangle: Icon
  export const IndianRupee: Icon
  export const Percent: Icon
  export const Contact: Icon
  export const LogIn: Icon
}
