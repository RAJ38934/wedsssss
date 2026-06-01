import Link from "next/link"
import { ArrowLeft, Shield } from "lucide-react"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { AnimatedSection } from "@/components/ui/AnimatedSection"
import { generateMeta } from "@/lib/utils"

export const metadata = generateMeta(
  "Privacy Policy",
  "Privacy Policy of Shumanya Properties. Learn how we collect, use, and protect your personal information.",
  "/privacy"
)

const sections = [
  {
    title: "Information We Collect",
    content: "We collect information you provide when filling forms on our website, including your name, email address, phone number, and property preferences. We also automatically collect certain technical information such as IP address, browser type, and usage patterns to improve our services.",
  },
  {
    title: "How We Use Your Information",
    content: "We use your information to respond to your inquiries, provide property recommendations, send relevant offers and updates (with your consent), improve our website experience, and comply with legal obligations. We do not sell your personal information to third parties.",
  },
  {
    title: "Information Sharing",
    content: "We may share your information with trusted partners including banks, legal advisors, and property developers strictly for facilitating your property transaction. All partners are bound by confidentiality agreements and data protection standards.",
  },
  {
    title: "Data Security",
    content: "We implement industry-standard security measures including SSL encryption, secure servers, and access controls to protect your personal information from unauthorized access, alteration, or disclosure.",
  },
  {
    title: "Cookies",
    content: "Our website uses cookies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser preferences. Disabling cookies may affect certain website features.",
  },
  {
    title: "Your Rights",
    content: "You have the right to access, update, or delete your personal information at any time. You may also withdraw consent for marketing communications. To exercise these rights, please contact us at info@shumanyaproperties.com.",
  },
  {
    title: "Third-Party Links",
    content: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies before providing any personal information.",
  },
  {
    title: "Changes to This Policy",
    content: "We reserve the right to update this privacy policy at any time. Changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.",
  },
]

export default function PrivacyPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">Privacy Policy</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-white/60">Last updated: June 1, 2026</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide max-w-3xl">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <Shield className="h-8 w-8 text-accent" />
              <p className="text-muted-foreground leading-relaxed">
                At Shumanya Properties, we take your privacy seriously. This policy describes how we collect,
                use, and protect your personal information when you use our website and services.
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
          <AnimatedSection delay={0.3} className="mt-12 pt-8 border-t border-border">
            <h2 className="text-xl font-semibold text-primary">Contact Us</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              If you have any questions about this privacy policy, please contact us at{" "}
              <a href="mailto:info@shumanyaproperties.com" className="text-accent hover:underline">info@shumanyaproperties.com</a>{" "}
              or call <a href="tel:+919990098346" className="text-accent hover:underline">+91 9990098346</a>.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.35} className="mt-8">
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
