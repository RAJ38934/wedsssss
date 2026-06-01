import Link from "next/link"
import { FileText, Headphones, Scale, Receipt, Building2, Bell, Plane, Truck, Wifi, MessageCircle, Phone, ChevronDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { generateMeta, cn } from "@/lib/utils"

export const metadata = generateMeta(
  "NRI Services",
  "Comprehensive NRI real estate services in Greater Noida. Easy documentation, remote assistance, legal support, and property management for NRIs investing in India.",
  "/nri"
)

const benefits = [
  { icon: FileText, title: "Easy Documentation", description: "Simplified paperwork with digital signing options. We handle all legal formalities on your behalf." },
  { icon: Headphones, title: "Remote Assistance", description: "Virtual site tours, video calls, and regular updates so you can make informed decisions from anywhere." },
  { icon: Scale, title: "Legal Support", description: "End-to-end legal verification, title checks, and compliance assurance for a hassle-free purchase." },
  { icon: Receipt, title: "Tax Guidance", description: "Expert advice on NRI tax implications, TDS on property purchases, and capital gains tax planning." },
  { icon: Building2, title: "Property Management", description: "Complete property management services including rent collection, maintenance, and tenant handling." },
  { icon: Bell, title: "Regular Updates", description: "Timely updates on project progress, market trends, and regulatory changes affecting your investment." },
]

const steps = [
  { step: 1, title: "Initial Consultation", description: "Discuss your requirements, budget, and preferred locations with our NRI specialist." },
  { step: 2, title: "Property Shortlisting", description: "We curate a list of properties matching your criteria with detailed virtual walkthroughs." },
  { step: 3, title: "Legal Due Diligence", description: "Complete verification of property title, approvals, and legal compliance." },
  { step: 4, title: "Booking & Documentation", description: "Assistance with booking forms, Power of Attorney, and all required paperwork." },
  { step: 5, title: "Payment & Financing", description: "Guidance on NRE/NRO accounts, home loans for NRIs, and forex transfers." },
  { step: 6, title: "Post-Purchase Support", description: "Property registration, handover assistance, and ongoing management support." },
]

const whyInvest = [
  {
    icon: Plane,
    title: "Jewar International Airport",
    description: "Set to open on June 15, 2026, the airport will be India's largest, driving massive appreciation in surrounding property values.",
  },
  {
    icon: Truck,
    title: "Yamuna Expressway",
    description: "World-class 165 km expressway connecting Greater Noida to Agra, with multiple industrial and logistic hubs along the corridor.",
  },
  {
    icon: Wifi,
    title: "Smart Infrastructure",
    description: "Planned IT cities, educational hubs, medical facilities, and metro connectivity make Greater Noida a future-ready investment destination.",
  },
]

const faqs = [
  {
    question: "Can NRIs buy property in India?",
    answer: "Yes, NRIs can buy residential and commercial properties in India. There are no restrictions on the number of properties they can purchase. Agricultural land, farmhouses, and plantation properties require special permits.",
  },
  {
    question: "What is the process for an NRI to get a home loan in India?",
    answer: "NRIs can avail home loans from Indian banks and financial institutions. The process is similar to resident Indians but requires additional documentation including passport, visa, NRE/NRO account statements, and income proof from the country of residence.",
  },
  {
    question: "Do I need to be physically present for registration?",
    answer: "No, you can execute a Power of Attorney (PoA) in favor of a trusted person or our representative to handle the registration process on your behalf. We facilitate PoA execution at the Indian embassy in your country of residence.",
  },
  {
    question: "What are the tax implications for NRIs selling property in India?",
    answer: "NRIs are subject to TDS (Tax Deducted at Source) on property sales — 20% on long-term capital gains and 30% on short-term gains. Tax planning with indexation benefits and exemptions under Section 54 can help reduce the tax burden.",
  },
  {
    question: "How can I verify the property if I am abroad?",
    answer: "We provide complete virtual assistance including video tours, digital document sharing, online legal verification reports, and regular video calls with our team. All documentation can be handled digitally with e-signatures.",
  },
]

export default function NRIPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">NRI Services</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              NRI Real Estate Services
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Investing in Indian real estate from abroad? We make it seamless, secure, and completely hassle-free.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a href="https://wa.me/919990098346" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="tel:+919990098346">
                  <Phone className="h-4 w-4" />
                  Call +91 9990098346
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Benefits of Choosing Shumanya Properties"
              subtitle="We understand the unique challenges NRIs face. Our services are designed to make your investment journey smooth and transparent."
            />
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {benefits.map(({ icon: Icon, title, description }, i) => (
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

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="How It Works"
              subtitle="A simple 6-step process designed for NRIs investing from anywhere in the world."
            />
          </AnimatedSection>
          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />
            <div className="space-y-8 lg:space-y-12">
              {steps.map((item, i) => (
                <AnimatedSection key={item.step} delay={i * 0.1}>
                  <div className={cn(
                    "flex flex-col lg:flex-row items-center gap-6 lg:gap-8",
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  )}>
                    <div className={cn(
                      "flex-1 text-center lg:text-left",
                      i % 2 === 0 ? "lg:text-right" : ""
                    )}>
                      <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                      <p className="mt-1 text-muted-foreground">{item.description}</p>
                    </div>
                    <div className="relative z-10 flex items-center justify-center h-14 w-14 rounded-full bg-accent text-primary-dark font-bold text-lg shrink-0 shadow-lg">
                      {String(item.step).padStart(2, "0")}
                    </div>
                    <div className="flex-1 hidden lg:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Why Invest in Greater Noida?"
              subtitle="Greater Noida is emerging as one of India's most promising real estate destinations."
            />
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {whyInvest.map((item, i) => {
              const Icon = item.icon
              return (
                <AnimatedSection key={item.title} delay={i * 0.1}>
                  <Card className="p-8 h-full text-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-primary text-white mx-auto">
                      <Icon className="h-8 w-8" />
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
        <div className="container-wide max-w-3xl">
          <AnimatedSection>
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Answers to common questions about NRI property investment in India."
            />
          </AnimatedSection>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={faq.question} delay={i * 0.05}>
                <details className="group rounded-xl border border-border bg-white overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none text-primary font-semibold hover:bg-muted/50 transition-colors">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180 shrink-0" />
                  </summary>
                  <div className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-border pt-4">
                    {faq.answer}
                  </div>
                </details>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Invest from Abroad?
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Our NRI team is just a message away. Let us help you make the right investment decision.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <a href="https://wa.me/919990098346" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="tel:+919990098346">
                  <Phone className="h-4 w-4" />
                  Call +91 9990098346
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
