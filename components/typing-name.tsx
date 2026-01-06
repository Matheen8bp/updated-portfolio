"use client"

import React, { useEffect, useRef, useState } from "react"

type Options = {
  charSpeed?: number
  wordPause?: number
  endDelay?: number
}

function useTypeAffect(text: string, opts: Options = {}) {
  const { charSpeed = 40, wordPause = 220, endDelay = 800 } = opts
  const [display, setDisplay] = useState("")
  const mounted = useRef(true)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  useEffect(() => {
    // Type characters sequentially with slight pauses after spaces
    let i = 0
    const step = () => {
      if (!mounted.current) return
      if (i <= text.length) {
        setDisplay(text.slice(0, i))
        i++
        const nextChar = text.charAt(i - 1)
        const delay = nextChar === " " ? wordPause : charSpeed
        timer.current = window.setTimeout(step, delay)
      } else {
        // finished typing, keep final text after a small delay
        timer.current = window.setTimeout(() => {
          if (!mounted.current) return
          setDisplay(text)
        }, endDelay)
      }
    }

    // kick off
    setDisplay("")
    timer.current = window.setTimeout(step, charSpeed)

    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [text, charSpeed, wordPause, endDelay])

  return display
}

export function TypingName() {
  // type with a space: "I am matheen"
  const primary = useTypeAffect("I am matheen", { charSpeed: 50, wordPause: 180, endDelay: 600 })
  // blinking cursor state
  const [showCursor, setShowCursor] = useState(true)
  useEffect(() => {
    const id = window.setInterval(() => setShowCursor((s) => !s), 520)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="inline-block">
      <div className="text-4xl md:text-6xl font-bold leading-tight">
        <span className="text-slate-100">{primary}</span>
        <span className="ml-2 text-primary" aria-hidden>
          {showCursor ? "|" : ""}
        </span>
      </div>
      <div className="mt-2 text-lg md:text-xl font-semibold text-primary">
        Next-Level Web Developer.
      </div>
    </div>
  )
}

