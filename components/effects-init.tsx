"use client"

import { useEffect } from "react"

/**
 * EffectsInit
 * - Adds `is-revealed` to elements when they enter the viewport (once) using IntersectionObserver.
 * - Targets common section/card selectors so HTML structure is not changed.
 * - Leaves elements alone if user prefers reduced motion.
 */
export default function EffectsInit() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const selectors = [
      "section",
      "article",
      ".bg-card",
      ".card",
      ".CardWrapper",
      ".testimonials > *",
      ".services > *",
      ".projects > *",
      ".stats > *",
    ]

    const elems = Array.from(document.querySelectorAll(selectors.join(","))) as HTMLElement[]
    if (!elems.length) return

    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    )

    elems.forEach((el) => obs.observe(el))

    return () => obs.disconnect()
  }, [])

  return null
}
