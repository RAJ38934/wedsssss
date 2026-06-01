import Link from "next/link"
import { Building2, Shield, Handshake, TrendingUp, Clock, Award } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import PropertyCard from "@/components/property/PropertyCard"
import HeroSection from "@/components/layout/HeroSection"

const features = [
  { icon: Shield, title: "Trusted Since 2015", description: "Over a decade of excellence in real estate services across Greater Noida." },
  { icon: Handshake, title: "100% Transparent Deals", description: "Complete transparency in pricing, documentation, and legal procedures." },
  { icon: TrendingUp, title: "Best Investment Returns", description: "Expert guidance on high-growth areas near Jewar Airport and Yamuna Expressway." },
  { icon: Building2, title: "Premium Properties", description: "Carefully curated selection of residential and commercial properties." },
  { icon: Clock, title: "Timely Possession", description: "We ensure your property is delivered on time with zero hassles." },
  { icon: Award, title: "Expert Guidance", description: "Professional team with deep knowledge of Greater Noida real estate market." },
]

const testimonials = [
  { name: "Rajesh Kumar", location: "Greater Noida", rating: 5, content: "Shumanya Properties helped me find the perfect apartment near Jewar Airport. Their team was professional and guided me through every step. Highly recommended!", propertyType: "Apartment" },
  { name: "Priya Sharma", location: "Delhi", rating: 5, content: "As an NRI, I was worried about investing in Indian real estate. Shumanya made the entire process seamless. They handled everything from site visit to registration.", propertyType: "Villa" },
  { name: "Amit Verma", location: "Noida", rating: 5, content: "Best real estate consultants in Greater Noida! They helped me get a great deal on a commercial shop. Their market knowledge is exceptional.", propertyType: "Commercial" },
  { name: "Neha Gupta", location: "Ghaziabad", rating: 4, content: "Very satisfied with their service. They understood my requirements perfectly and showed me properties that matched my budget and preferences.", propertyType: "Apartment" },
]

const featuredProperties = [
  {
    id: "1", title: "Luxury 3BHK Apartment near Jewar Airport", slug: "luxury-3bhk-jewar-airport",
    shortDescription: "Premium 3BHK apartments with modern amenities, located just minutes from Jewar International Airport.",
    price: 4500000, status: "NEW_LAUNCH", category: "RESIDENTIAL_APARTMENT", bedrooms: 3, bathrooms: 2,
    totalArea: 1450, areaUnit: "sq. ft.", address: "Sector 10", city: "Greater Noida", locality: "Near Jewar Airport",
    images: null, featured: true,
  },
  {
    id: "2", title: "Commercial Shop in Yamuna Expressway", slug: "commercial-shop-yamuna-expressway",
    shortDescription: "High-visibility commercial shop on Yamuna Expressway with excellent footfall and growth potential.",
    price: 2800000, status: "READY_TO_MOVE", category: "COMMERCIAL_SHOP", bedrooms: null, bathrooms: 1,
    totalArea: 600, areaUnit: "sq. ft.", address: "Yamuna Expressway", city: "Greater Noida", locality: "Yamuna Expressway",
    images: null, featured: true,
  },
  {
    id: "3", title: "4BHK Independent Villa in Tech Zone", slug: "4bhk-villa-tech-zone",
    shortDescription: "Spacious 4BHK independent villa in the thriving Tech Zone area with all modern conveniences.",
    price: 8500000, status: "UNDER_CONSTRUCTION", category: "RESIDENTIAL_VILLA", bedrooms: 4, bathrooms: 3,
    totalArea: 2400, areaUnit: "sq. ft.", address: "Tech Zone 4", city: "Greater Noida", locality: "Tech Zone",
    images: null, featured: true,
  },
  {
    id: "4", title: "Residential Plot for Investment", slug: "residential-plot-investment",
    shortDescription: "Prime residential plot in a developing sector near Jewar Airport. Perfect for long-term investment.",
    price: 3500000, status: "PRE_LAUNCH", category: "RESIDENTIAL_PLOT", bedrooms: null, bathrooms: null,
    totalArea: 1200, areaUnit: "sq. ft.", address: "Sector 12", city: "Greater Noida", locality: "Near Airport",
    images: null, featured: true,
  },
]

const blogPosts = [
  { id: "1", title: "Jewar Airport: Transforming Greater Noida Real Estate", slug: "jewar-airport-real-estate-impact", excerpt: "The upcoming Jewar International Airport is set to revolutionize real estate in Greater Noida. Discover why now is the best time to invest.", category: "Market Insights", readTime: 5, coverImage: null, createdAt: new Date("2026-01-15") },
  { id: "2", title: "NRI Guide: Investing in Indian Real Estate 2026", slug: "nri-guide-investing-indian-real-estate", excerpt: "A comprehensive guide for NRIs looking to invest in Indian real estate. Tax benefits, regulations, and top locations to consider.", category: "NRI Guide", readTime: 8, coverImage: null, createdAt: new Date("2026-02-01") },
  { id: "3", title: "Top 5 Areas to Invest in Greater Noida for 2026", slug: "top-5-areas-invest-greater-noida-2026", excerpt: "Our expert analysis of the top investment hotspots in Greater Noida for 2026, including ROI projections and development plans.", category: "Investment", readTime: 6, coverImage: null, createdAt: new Date("2026-03-10") },
]

export default function Home() {
  return (
    <>
      <HeroSection />

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24">
          <div className="container-wide">
            <SectionHeading
              title="Why Choose Shumanya Properties?"
              subtitle="We are committed to providing the best real estate experience with transparency, expertise, and personalized service."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {features.map(({ icon: Icon, title, description }, i) => (
                <AnimatedSection key={title} delay={i * 0.1} direction="up">
                  <Card hover className="p-6">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-accent/10 text-accent mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-primary">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24 bg-muted">
          <div className="container-wide">
            <SectionHeading
              title="Featured Properties"
              subtitle="Explore our handpicked selection of premium properties in Greater Noida's most sought-after locations."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProperties.map((property, i) => (
                <AnimatedSection key={property.id} delay={i * 0.1} direction="up">
                  <PropertyCard property={property as any} />
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection delay={0.4} direction="up">
              <div className="mt-10 text-center">
                <Button size="lg" variant="outline" asChild>
                  <Link href="/properties">View All Properties</Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection direction="left" delay={0.2}>
                <div>
                  <Badge variant="accent" className="mb-4">Investment Opportunity</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                    Jewar Airport Opening Soon
                  </h2>
                  <p className="mt-4 text-white/70 text-lg leading-relaxed">
                    With the Jewar International Airport set to open on June 15, 2026, property values
                    in Greater Noida are poised for significant appreciation. Now is the perfect time
                    to invest in this rapidly developing region.
                  </p>
                  <ul className="mt-6 space-y-3">
                    {[
                      "Property values expected to appreciate 30-50% post-airport opening",
                      "Excellent connectivity via Yamuna Expressway and FNG",
                      "World-class infrastructure including schools, hospitals, and malls",
                      "Growing commercial and IT hub with major companies setting up base",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-white/80">
                        <span className="h-5 w-5 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs">✓</span>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Button size="lg" asChild>
                      <Link href="/investment">Explore Investment Options</Link>
                    </Button>
                    <Button size="lg" variant="white" asChild>
                      <Link href="/contact">Talk to an Expert</Link>
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection direction="right" delay={0.4}>
                <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">🛫</div>
                    <h3 className="text-2xl font-bold text-accent">June 15, 2026</h3>
                    <p className="text-white/60 mt-2">Jewar International Airport Opening</p>
                    <div className="mt-6 grid grid-cols-3 gap-4">
                      {[{ value: "5,000+", label: "Acres" }, { value: "6 Cr+", label: "Annual Passengers" }, { value: "₹29,000 Cr", label: "Investment" }].map((s) => (
                        <div key={s.label} className="text-center">
                          <div className="text-lg font-bold text-accent">{s.value}</div>
                          <div className="text-xs text-white/50">{s.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24">
          <div className="container-wide">
            <SectionHeading
              title="What Our Clients Say"
              subtitle="Real feedback from our valued clients who found their dream properties with us."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((t, i) => (
                <AnimatedSection key={t.name} delay={i * 0.1} direction="up">
                  <Card hover className="p-6">
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`text-sm ${i < t.rating ? "text-accent" : "text-border"}`}>★</span>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="font-semibold text-primary text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24 bg-muted">
          <div className="container-wide">
            <SectionHeading
              title="Latest from Our Blog"
              subtitle="Stay informed with expert insights on real estate trends, investment tips, and Greater Noida market updates."
            />
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {blogPosts.map((post, i) => (
                <AnimatedSection key={post.id} delay={i * 0.1} direction="up">
                  <Card hover className="overflow-hidden">
                    <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <span className="text-4xl">📰</span>
                    </div>
                    <CardContent>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Badge variant="navy">{post.category}</Badge>
                        <span>{post.readTime} min read</span>
                      </div>
                      <h3 className="font-semibold text-primary line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
                      <Button variant="ghost" size="sm" className="mt-3 p-0 hover:bg-transparent hover:text-accent" asChild>
                        <Link href={`/blog/${post.slug}`}>Read More →</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection delay={0.4}>
              <div className="mt-10 text-center">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/blog">View All Posts</Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection direction="up">
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="container-wide text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Find Your Dream Property?
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Let our expert team guide you through the best real estate opportunities in Greater Noida.
              Schedule a free consultation today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Schedule a Visit</Link>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="tel:+919990098346">Call +91 9990098346</a>
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  )
}
