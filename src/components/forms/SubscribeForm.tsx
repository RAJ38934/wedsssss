"use client"

import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { CheckCircle } from "lucide-react"

interface SubscribeFormProps {
  variant?: "default" | "dark"
  className?: string
}

export default function SubscribeForm({ variant = "default", className }: SubscribeFormProps) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || "Subscription failed")

      setSuccess(true)
      setEmail("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <CheckCircle className="h-4 w-4 text-green-400" />
        <span className={variant === "dark" ? "text-green-300" : "text-green-600"}>
          Subscribed successfully!
        </span>
      </div>
    )
  }

  const inputClass = variant === "dark"
    ? "w-full h-11 rounded-lg bg-white/10 border border-white/20 px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent transition-colors"
    : "flex-1 h-13 rounded-lg bg-white/10 border border-white/20 px-5 py-2 text-base text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent transition-colors"

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={variant === "dark" ? "Your email address" : "Enter your email"}
          className={inputClass}
          required
        />
        <Button
          type="submit"
          size={variant === "dark" ? "sm" : "lg"}
          variant={variant === "dark" ? "white" : "primary"}
          className={variant === "dark" ? "w-full" : "shrink-0"}
          loading={loading}
        >
          Subscribe
        </Button>
      </div>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </form>
  )
}
