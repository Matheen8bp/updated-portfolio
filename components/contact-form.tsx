"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function ContactForm() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          placeholder="First Name"
          className="bg-card border border-primary/20 rounded-lg p-3 w-full focus:outline-none focus:border-primary"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="bg-card border border-primary/20 rounded-lg p-3 w-full focus:outline-none focus:border-primary"
        />
      </div>
      <input
        type="email"
        placeholder="Email"
        className="bg-card border border-primary/20 rounded-lg p-3 w-full focus:outline-none focus:border-primary"
      />
      <textarea
        placeholder="Message"
        rows={6}
        className="bg-card border border-primary/20 rounded-lg p-3 w-full focus:outline-none focus:border-primary"
      />
      <Button size="lg" className="w-full">
        Send Message
      </Button>
    </form>
  )
}
