import Link from "next/link"
import { Shield, Handshake, TrendingUp, Building2, Clock, Award, Target, Eye, Heart, CheckCircle, Phone, Mail, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { generateMeta } from "@/lib/utils"

export const metadata = generateMeta(
  "About Us",
  "Learn about Shumanya Properties — Greater Noida's trusted real estate partner since 2015. Our story, team, mission, and values.",
  "/about"
)

const stats = [
  { value: "500+", label: "Properties Sold" },
  { value: "1000+", label: "Happy Clients" },
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
]

const team = [
  { name: "Rajesh Shukla", role: "Founder & CEO", initials: "RS", gradient: "from-blue-600 to-purple-600" },
  { name: "Anita Verma", role: "Head of Sales", initials: "AV", gradient: "from-emerald-500 to-teal-600" },
  { name: "Vikram Singh", role: "Legal & Compliance", initials: "VS", gradient: "from-amber-500 to-orange-600" },
  { name: "Priya Mehta", role: "Client Relations", initials: "PM", gradient: "from-pink-500 to-rose-600" },
  { name: "Amit Joshi", role: "Investment Advisor", initials: "AJ", gradient: "from-cyan-500 to-blue-600" },
]

const missionVisionValues = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide transparent, reliable, and exceptional real estate services that help our clients find the perfect property for their needs and investment goals.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To be the most trusted real estate brand in Greater Noida, known for integrity, market expertise, and unwavering commitment to client satisfaction.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description: "Integrity, transparency, customer-centricity, and deep market knowledge form the foundation of everything we do at Shumanya Properties.",
  },
]

const features = [
  { icon: Shield, title: "Trusted Since 2015", description: "Over a decade of excellence in real estate services across Greater Noida." },
  { icon: Handshake, title: "100% Transparent Deals", description: "Complete transparency in pricing, documentation, and legal procedures." },
  { icon: TrendingUp, title: "Best Investment Returns", description: "Expert guidance on high-growth areas near Jewar Airport and Yamuna Expressway." },
  { icon: Building2, title: "Premium Properties", description: "Carefully curated selection of residential and commercial properties." },
  { icon: Clock, title: "Timely Possession", description: "We ensure your property is delivered on time with zero hassles." },
  { icon: Award, title: "Expert Guidance", description: "Professional team with deep knowledge of Greater Noida real estate market." },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">About Us</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Your Trusted Real Estate Partner in Greater Noida
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Since 2015, Shumanya Properties has been helping families and investors find the perfect property with transparency, expertise, and personalized care.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <Badge variant="navy" className="mb-4">Our Story</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
                Building Dreams in Greater Noida Since 2015
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Shumanya Properties was founded in 2015 with a simple vision — to make real estate
                  transactions in Greater Noida transparent, hassle-free, and rewarding for every client.
                  What started as a small consultancy has grown into one of the region&apos;s most trusted
                  real estate firms.
                </p>
                <p>
                  Over the past decade, we have facilitated over 500 successful property transactions,
                  serving more than 1,000 satisfied clients. Our deep understanding of the Greater Noida
                  market — from emerging sectors near Jewar Airport to established residential areas —
                  gives our clients a distinct advantage.
                </p>
                <p>
                  Whether you&apos;re a first-time homebuyer, an NRI looking to invest from abroad, or a
                  business seeking commercial space, our team brings unmatched local knowledge and
                  professional integrity to every transaction.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Building2 className="h-16 w-16 text-accent mx-auto" />
                    <p className="mt-4 text-lg font-semibold text-primary">Shumanya Properties</p>
                    <p className="text-sm text-muted-foreground">Est. 2015</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent">{stat.value}</div>
                <div className="mt-2 text-sm text-white/60 uppercase tracking-wider">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Meet Our Team"
              subtitle="Experienced professionals dedicated to helping you find the perfect property."
            />
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <Card className="p-6 text-center">
                  <div className={`h-20 w-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto`}>
                    <span className="text-2xl font-bold text-white">{member.initials}</span>
                  </div>
                  <h3 className="mt-4 font-semibold text-primary">{member.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Mission, Vision & Values"
              subtitle="The principles that drive us every day."
            />
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {missionVisionValues.map((item, i) => {
              const Icon = item.icon
              return (
                <AnimatedSection key={item.title} delay={i * 0.1}>
                  <Card className="p-8 text-center h-full">
                    <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-primary text-white mx-auto">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-primary">{item.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{item.description}</p>
                  </Card>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Why Choose Shumanya Properties?"
              subtitle="We are committed to providing the best real estate experience with transparency, expertise, and personalized service."
            />
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map(({ icon: Icon, title, description }, i) => (
              <AnimatedSection key={title} delay={i * 0.05}>
                <Card className="p-6 h-full">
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

      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Work with Us?
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Let our expert team guide you through the best real estate opportunities in Greater Noida.
              Schedule a free consultation today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">Get in Touch</Link>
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
