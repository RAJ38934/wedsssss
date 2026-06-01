"use client"

import { useState } from "react"
import { Phone, X } from "lucide-react"

export default function FloatingContact() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {open && (
        <div className="absolute bottom-16 left-0 bg-white rounded-xl shadow-xl border border-border p-4 w-64 animate-in slide-in-from-bottom-2">
          <button
            onClick={() => setOpen(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
          <h4 className="font-semibold text-primary text-sm mb-3">Need Help?</h4>
          <a
            href="tel:+919990098346"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-light transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call +91 9990098346
          </a>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Mon-Sat | 10:00 AM - 7:00 PM
          </p>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center h-12 w-12 rounded-full bg-accent text-primary-dark shadow-lg hover:bg-accent-light hover:shadow-xl hover:scale-105 transition-all duration-200"
        aria-label="Contact us"
      >
        <Phone className="h-5 w-5" />
      </button>
    </div>
  )
}
