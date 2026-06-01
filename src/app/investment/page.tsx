import Link from "next/link"
import dynamic from "next/dynamic"
import { TrendingUp, Download, Phone } from "lucide-react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { generateMeta } from "@/lib/utils"

const InvestmentCalculator = dynamic(() => import("@/components/investment/InvestmentCalculator"))
const ROIChart = dynamic(() => import("@/components/investment/ROIChart"))

export const metadata = generateMeta(
  "Investment Opportunities",
  "Explore premium real estate investment opportunities in Greater Noida. High-growth areas near Jewar Airport with exceptional ROI potential.",
  "/investment"
)

const hotspots = [
  { name: "Sector 10 (Near Airport)", propertyType: "Residential & Commercial", avgPrice: "₹4,500 – 6,500/sq.ft.", roi: "30-40%", badge: "High Growth" },
  { name: "Yamuna Expressway Corridor", propertyType: "Commercial & Mixed-Use", avgPrice: "₹3,500 – 5,000/sq.ft.", roi: "25-35%", badge: "Hotspot" },
  { name: "Tech Zone 4", propertyType: "Residential Villas", avgPrice: "₹5,500 – 8,000/sq.ft.", roi: "20-30%", badge: "Premium" },
  { name: "Sector 12 (Jewar Airport)", propertyType: "Plots & Apartments", avgPrice: "₹3,000 – 4,500/sq.ft.", roi: "35-45%", badge: "Best Value" },
  { name: "Knowledge Park", propertyType: "Affordable Housing", avgPrice: "₹2,500 – 3,500/sq.ft.", roi: "20-25%", badge: "Affordable" },
]

const roiTable = [
  { area: "Near Jewar Airport", avgPrice: "₹4,500/sq.ft.", appreciation: "35-45%", recommended: "Long-term Investment" },
  { area: "Yamuna Expressway", avgPrice: "₹3,500/sq.ft.", appreciation: "25-35%", recommended: "Commercial Investment" },
  { area: "Tech Zone", avgPrice: "₹5,500/sq.ft.", appreciation: "20-30%", recommended: "Premium Residential" },
  { area: "Sector 12", avgPrice: "₹3,000/sq.ft.", appreciation: "35-45%", recommended: "Plot Investment" },
  { area: "Knowledge Park", avgPrice: "₹2,500/sq.ft.", appreciation: "20-25%", recommended: "First-time Buyers" },
]

export default function InvestmentPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">Investment Opportunities</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Smart Investments in Greater Noida
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Discover high-growth real estate opportunities in India&apos;s most promising property market.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Talk to an Expert</Link>
              </Button>
              <Button size="lg" variant="white" asChild>
                <Link href="/properties">View Properties</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <Badge variant="accent" className="mb-4">Why Now?</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                Why Invest in Greater Noida Right Now?
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Greater Noida is at the cusp of a real estate revolution. With the Jewar International Airport
                  set to open on June 15, 2026, property values in the region are expected to appreciate
                  significantly. Early investors stand to gain the most.
                </p>
                <p>
                  The Yamuna Expressway corridor, upcoming metro connectivity, and planned IT and industrial hubs
                  make Greater Noida a compelling destination for both residential and commercial investment.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { value: "June 15", label: "Airport Opening" },
                  { value: "30-50%", label: "Expected Appreciation" },
                  { value: "5,000+", label: "Acres Airport" },
                  { value: "₹29,000 Cr", label: "Project Investment" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-3 rounded-xl bg-accent/5 border border-accent/10">
                    <div className="text-lg font-bold text-accent">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <TrendingUp className="h-16 w-16 text-accent mx-auto" />
                  <p className="mt-4 text-lg font-semibold text-primary">Capital Appreciation Trend</p>
                  <p className="text-sm text-muted-foreground">2015 – 2026 Projected Growth</p>
                  <div className="mt-6 flex items-end justify-center gap-3">
                    {[40, 55, 45, 60, 75, 100].map((h, i) => (
                      <div key={i} style={{ height: `${h}px` }} className="w-8 rounded-t-md bg-gradient-to-t from-accent to-accent-light opacity-80" />
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Investment Hotspots"
              subtitle="High-growth areas in Greater Noida with exceptional investment potential."
            />
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {hotspots.map((spot, i) => (
              <AnimatedSection key={spot.name} delay={i * 0.05}>
                <Card className="p-6 h-full">
                  <Badge variant={spot.badge === "Hotspot" ? "accent" : spot.badge === "Premium" ? "navy" : spot.badge === "Best Value" ? "green" : spot.badge === "Affordable" ? "amber" : "blue"} className="mb-3">
                    {spot.badge}
                  </Badge>
                  <h3 className="font-semibold text-primary leading-snug">{spot.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{spot.propertyType}</p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avg Price</span>
                      <span className="font-semibold text-primary">{spot.avgPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-muted-foreground">Expected ROI</span>
                      <span className="font-semibold text-green-600">{spot.roi}</span>
                    </div>
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <AnimatedSection>
              <SectionHeading
                title="Investment Calculator"
                subtitle="Estimate your potential returns on property investment in Greater Noida."
                align="left"
              />
              <InvestmentCalculator />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <SectionHeading
                title="ROI Comparison"
                subtitle="Year-on-year growth comparison across hotspots."
                align="left"
              />
              <ROIChart />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="ROI Comparison Table"
              subtitle="Detailed analysis of expected returns across key investment areas."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="p-4 font-semibold">Area</th>
                    <th className="p-4 font-semibold">Avg Price/sq.ft.</th>
                    <th className="p-4 font-semibold">Expected Appreciation</th>
                    <th className="p-4 font-semibold">Recommended For</th>
                  </tr>
                </thead>
                <tbody>
                  {roiTable.map((row, i) => (
                    <tr key={row.area} className={i % 2 === 0 ? "bg-white" : "bg-muted"}>
                      <td className="p-4 font-medium text-primary">{row.area}</td>
                      <td className="p-4 text-muted-foreground">{row.avgPrice}</td>
                      <td className="p-4">
                        <Badge variant="green">{row.appreciation}</Badge>
                      </td>
                      <td className="p-4 text-muted-foreground">{row.recommended}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedSection>
              <Card className="p-8 bg-primary text-white h-full">
                <Download className="h-10 w-10 text-accent" />
                <h3 className="mt-4 text-2xl font-bold">Download Investment Brochure</h3>
                <p className="mt-2 text-white/70 leading-relaxed">
                  Get our comprehensive investment guide covering hotspot analysis, ROI projections, and expert recommendations.
                </p>
                <Button size="lg" variant="white" className="mt-6" asChild>
                  <Link href="/contact?subject=Request Investment Brochure">Download Brochure</Link>
                </Button>
              </Card>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <Card className="p-8 border-accent border-2 h-full">
                <Phone className="h-10 w-10 text-accent" />
                <h3 className="mt-4 text-2xl font-bold text-primary">Talk to an Expert</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Speak with our investment advisors for a personalized consultation and property recommendations.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Button size="lg" asChild>
                    <a href="tel:+919990098346">Call +91 9990098346</a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/contact">Schedule a Meeting</Link>
                  </Button>
                </div>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold">
              Start Your Investment Journey
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              The Greater Noida real estate market is poised for unprecedented growth. Don&apos;t miss out on this opportunity.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Get Started Today</Link>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="tel:+919990098346">Call +91 9990098346</a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
