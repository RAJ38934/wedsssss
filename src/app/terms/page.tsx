import Link from "next/link"
import { ArrowLeft, Scale } from "lucide-react"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { generateMeta } from "@/lib/utils"

export const metadata = generateMeta(
  "Terms & Conditions",
  "Terms and Conditions of Shumanya Properties. Understand the terms governing the use of our website and services.",
  "/terms"
)

const sections = [
  {
    title: "Acceptance of Terms",
    content: "By accessing and using this website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.",
  },
  {
    title: "Property Information",
    content: "All property listings, prices, and specifications displayed on this website are for informational purposes only. While we strive for accuracy, we recommend verifying all details through direct consultation with our team before making any decisions.",
  },
  {
    title: "No Guarantee",
    content: "Shumanya Properties acts as a real estate consultant and facilitator. We do not guarantee the availability, pricing, or specific features of any property listed on our website. All information is subject to change without prior notice.",
  },
  {
    title: "Intellectual Property",
    content: "All content on this website including text, images, logos, and design elements is the property of Shumanya Properties unless otherwise stated. Unauthorized reproduction or distribution of this content is strictly prohibited.",
  },
  {
    title: "User Responsibilities",
    content: "Users agree to provide accurate information when using our contact forms or services. Any misrepresentation or fraudulent activity may result in termination of services and legal action.",
  },
  {
    title: "Limitation of Liability",
    content: "Shumanya Properties shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use our website or services, including but not limited to property transactions facilitated through our platform.",
  },
  {
    title: "Third-Party Services",
    content: "We may link to or partner with third-party service providers including banks, legal firms, and developers. We are not responsible for the actions, policies, or services of these third parties.",
  },
  {
    title: "Changes to Terms",
    content: "We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of our website after changes constitutes acceptance of the new terms.",
  },
  {
    title: "Governing Law",
    content: "These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of courts in Greater Noida, Uttar Pradesh.",
  },
]

export default function TermsPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">Terms & Conditions</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Terms & Conditions
            </h1>
            <p className="mt-4 text-white/60">Last updated: June 1, 2026</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide max-w-3xl">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <Scale className="h-8 w-8 text-accent" />
              <p className="text-muted-foreground leading-relaxed">
                Please read these Terms and Conditions carefully before using the Shumanya Properties website
                or engaging our services. By using our website, you agree to these terms.
              </p>
            </div>
          </AnimatedSection>
          <div className="space-y-8">
            {sections.map((section, i) => (
              <AnimatedSection key={section.title} delay={i * 0.05}>
                <h2 className="text-xl font-semibold text-primary">{section.title}</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">{section.content}</p>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.35} className="mt-12 pt-8 border-t border-border">
            <h2 className="text-xl font-semibold text-primary">Contact Us</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              For questions about these terms, please contact us at{" "}
              <a href="mailto:info@shumanyaproperties.com" className="text-accent hover:underline">info@shumanyaproperties.com</a>{" "}
              or call <a href="tel:+919990098346" className="text-accent hover:underline">+91 9990098346</a>.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.4} className="mt-8">
            <Button variant="outline" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
