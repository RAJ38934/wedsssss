"use client"

import { useState, FormEvent } from "react"
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Building2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Badge } from "@/components/ui/Badge"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { AnimatedSection } from "@/components/ui/AnimatedSection"

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 9990098346", href: "tel:+919990098346" },
  { icon: Mail, label: "Email", value: "info@shumanyaproperties.com", href: "mailto:info@shumanyaproperties.com" },
  { icon: MapPin, label: "Office Address", value: "Sector Alpha, Greater Noida, Uttar Pradesh 201310" },
  { icon: Clock, label: "Business Hours", value: "Mon – Sat: 9:30 AM – 7:00 PM" },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Something went wrong")
      }

      setSuccess(true)
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="container-wide relative z-10">
          <AnimatedSection className="max-w-3xl">
            <Badge variant="accent" className="mb-4">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Get in Touch with Us
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl">
              Have a question or ready to find your dream property? Reach out to us — we&apos;re here to help.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2 space-y-10">
              <AnimatedSection>
                <SectionHeading title="Contact Information" subtitle="We'd love to hear from you." align="left" />
              </AnimatedSection>
              <div className="space-y-6">
                {contactInfo.map((info, i) => {
                  const Icon = info.icon
                  return (
                    <AnimatedSection key={info.label} delay={i * 0.1}>
                      <Card className="p-5 flex items-start gap-4">
                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-accent/10 text-accent shrink-0">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="text-primary font-semibold hover:text-accent transition-colors">
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-primary font-semibold">{info.value}</p>
                          )}
                        </div>
                      </Card>
                    </AnimatedSection>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-3">
              <AnimatedSection>
                <Card className="p-6 md:p-8">
                  <h3 className="text-xl font-semibold text-primary mb-6">Send Us a Message</h3>
                  {success ? (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                      <h4 className="mt-4 text-xl font-semibold text-primary">Message Sent!</h4>
                      <p className="mt-2 text-muted-foreground">Thank you for reaching out. We will get back to you shortly.</p>
                      <Button className="mt-6" onClick={() => setSuccess(false)}>Send Another Message</Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <Input
                          label="Full Name *"
                          name="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                        <Input
                          label="Email Address *"
                          name="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <Input
                          label="Phone Number"
                          name="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        <Input
                          label="Subject *"
                          name="subject"
                          placeholder="How can we help you?"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <Textarea
                        label="Message *"
                        name="message"
                        placeholder="Tell us about your requirements..."
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                      {error && <p className="text-sm text-red-500">{error}</p>}
                      <Button type="submit" size="lg" loading={loading} className="w-full sm:w-auto">
                        <Send className="h-4 w-4" />
                        {loading ? "Sending..." : "Send Message"}
                      </Button>
                    </form>
                  )}
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <div className="container-wide">
          <AnimatedSection>
            <SectionHeading
              title="Our Location"
              subtitle="Visit our office in Greater Noida."
            />
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="h-12 w-12 text-accent mx-auto" />
                <h3 className="mt-4 text-lg font-semibold text-primary">Shumanya Properties</h3>
                <p className="text-muted-foreground">Sector Alpha, Greater Noida, Uttar Pradesh 201310</p>
                <Button variant="outline" size="sm" className="mt-4" asChild>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">View on Google Maps</a>
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <AnimatedSection>
            <Building2 className="h-12 w-12 text-accent mx-auto" />
            <h2 className="mt-4 text-3xl md:text-4xl font-bold">
              Start Your Property Journey Today
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Whether you&apos;re buying, selling, or investing, our team is ready to assist you every step of the way.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <a href="tel:+919990098346">Call +91 9990098346</a>
              </Button>
              <Button size="lg" variant="white" asChild>
                <a href="https://wa.me/919990098346" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
