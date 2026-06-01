"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/Button"
import { AlertTriangle } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <AlertTriangle className="h-16 w-16 text-accent mx-auto" />
        <h1 className="mt-6 text-3xl font-bold text-primary">Something Went Wrong</h1>
        <p className="mt-3 text-muted-foreground leading-relaxed">
          We encountered an unexpected error. Our team has been notified. Please try again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button onClick={reset}>Try Again</Button>
          <Button variant="outline" asChild>
            <a href="/">Go Home</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
