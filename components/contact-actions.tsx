"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const PHONE = "+918096276260"
const WHATSAPP = `https://wa.me/918096276260`

function downloadVCard() {
  const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:Mohammed Matheen\nTEL;TYPE=CELL:${PHONE}\nEMAIL:mohammedmatheen8bp@gmail.com\nORG:matheen\nEND:VCARD`
  const blob = new Blob([vcard], { type: "text/vcard" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "Mohammed_Matheen.vcf"
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export default function ContactActions({
  showCopy = true,
  showSave = true,
  showWhatsApp = true,
  showCall = true,
}: {
  showCopy?: boolean
  showSave?: boolean
  showWhatsApp?: boolean
  showCall?: boolean
}) {
  const [copied, setCopied] = useState(false)
  const [info, setInfo] = useState("")

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PHONE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      // fallback: create temporary input
      const input = document.createElement("input")
      input.value = PHONE
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      input.remove()
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  async function handleCall(e?: React.MouseEvent) {
    if (e) e.preventDefault()
    setInfo("")
    const tel = `tel:${PHONE}`

    // Try to open the dialer. On mobile this should open the phone app.
    try {
      // First attempt: change location (works on most mobile browsers)
      window.location.href = tel
      // Also try window.open as a secondary attempt
      window.open(tel)
    } catch (err) {
      // ignore
    }

    // If not on a mobile device, provide a fallback by copying the number
    const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    if (!isMobile) {
      try {
        await navigator.clipboard.writeText(PHONE)
        setInfo('Phone number copied to clipboard — paste on your phone to call.')
      } catch (err) {
        setInfo('Phone: ' + PHONE)
      }
      setTimeout(() => setInfo(''), 4000)
    }
  }

  return (
    <div className="flex gap-3 items-center">
      {showCall ? (
        <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={handleCall}>
          Call
        </Button>
      ) : null}

      {showSave ? (
        <Button size="lg" variant="outline" className="border-primary text-primary" onClick={downloadVCard}>
          Save Contact
        </Button>
      ) : null}

      {showCopy ? (
        <Button size="lg" variant="ghost" className="text-gray-300" onClick={handleCopy}>
          {copied ? "Copied" : "Copy Number"}
        </Button>
      ) : null}

      {showWhatsApp ? (
        <Button size="lg" className="bg-green-600 hover:bg-green-700" asChild>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
        </Button>
      ) : null}

      {/* Accessible live region for fallback info */}
      <div aria-live="polite" className="sr-only" role="status">{info}</div>
    </div>
  )
}
