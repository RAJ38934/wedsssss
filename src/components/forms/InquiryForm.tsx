"use client"

import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Select } from "@/components/ui/Select"
import { Send, CheckCircle } from "lucide-react"

interface InquiryFormProps {
  propertyTitle?: string
  className?: string
}

export default function InquiryForm({ propertyTitle, className }: InquiryFormProps) {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          propertyTitle: formData.get("propertyTitle"),
          propertyType: formData.get("propertyType"),
          message: formData.get("message"),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Something went wrong")
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
        <h3 className="mt-4 text-lg font-semibold text-primary">Thank You!</h3>
        <p className="text-muted-foreground mt-1">
          We&apos;ll get back to you shortly.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <input type="hidden" name="propertyTitle" value={propertyTitle} />
      <div className="space-y-4">
        <Input id="name" name="name" label="Your Name" placeholder="Enter your name" required />
        <Input
          id="phone"
          name="phone"
          label="Phone Number"
          type="tel"
          placeholder="Enter your phone"
          required
        />
        <Input
          id="email"
          name="email"
          label="Email (Optional)"
          type="email"
          placeholder="Enter your email"
        />
        <Select
          id="propertyType"
          name="propertyType"
          label="Interested In"
          placeholder="Select property type"
          options={[
            { value: "apartment", label: "Apartment" },
            { value: "villa", label: "Villa" },
            { value: "plot", label: "Plot" },
            { value: "commercial", label: "Commercial" },
            { value: "farmhouse", label: "Farmhouse" },
          ]}
        />
        <Textarea id="message" name="message" label="Message" placeholder="Your message..." rows={3} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button type="submit" className="w-full" loading={loading}>
          <Send className="h-4 w-4" />
          Send Enquiry
        </Button>
      </div>
    </form>
  )
}
