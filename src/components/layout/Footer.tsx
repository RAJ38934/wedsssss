import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const socialIcons = {
  facebook: (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  youtube: (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  ),
  linkedin: (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  ),
}

const footerLinks = {
  quick: [
    { href: "/about", label: "About Us" },
    { href: "/properties", label: "Properties" },
    { href: "/nri", label: "NRI Services" },
    { href: "/investment", label: "Investment" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  properties: [
    { href: "/properties?category=residential", label: "Residential" },
    { href: "/properties?category=commercial", label: "Commercial" },
    { href: "/properties?category=plot", label: "Plots & Farmhouses" },
    { href: "/properties?status=new-launch", label: "New Launches" },
    { href: "/properties?status=ready-to-move", label: "Ready to Move" },
  ],
  support: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/contact", label: "Get Support" },
    { href: "/blog", label: "FAQ" },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-wide py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold">
                Shumanya<span className="text-accent">Properties</span>
              </span>
            </Link>
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              Your trusted partner in real estate since 2015. We help you find the perfect property
              in Greater Noida with expert guidance and transparent deals.
            </p>
            <div className="flex gap-3 mt-6">
              {[
                { key: "facebook", icon: socialIcons.facebook, href: "#" },
                { key: "instagram", icon: socialIcons.instagram, href: "#" },
                { key: "youtube", icon: socialIcons.youtube, href: "#" },
                { key: "linkedin", icon: socialIcons.linkedin, href: "#" },
              ].map(({ key, icon, href }) => (
                <a
                  key={key}
                  href={href}
                  className="flex items-center justify-center h-9 w-9 rounded-full bg-white/10 hover:bg-accent transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.quick.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Property Types
            </h3>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+919990098346"
                  className="flex items-start gap-3 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>+91 9990098346</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shumanyaproperties.com"
                  className="flex items-start gap-3 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>info@shumanyaproperties.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-white/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    Greater Noida, Uttar Pradesh
                    <br />
                    Near Jewar International Airport
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Shumanya Properties. All rights reserved.</p>
          <p>Powered by Excellence</p>
        </div>
      </div>
    </footer>
  )
}
