import { generateMeta } from "@/lib/utils"

export const metadata = generateMeta(
  "Our Blog",
  "Stay informed with expert insights on Greater Noida real estate. Market trends, NRI investment guides, property buying tips, and legal advice from Shumanya Properties.",
  "/blog"
)

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
