"use client"

import React, { useEffect, useRef } from 'react'

type Props = {
  children: React.ReactNode
}

export default function ThreeDEffect({ children }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current ?? document.documentElement

    if (!el) return
    const getIntensity = () => {
      const s = getComputedStyle(el)
      const rot = parseFloat(s.getPropertyValue('--site-3d-rot')) || 6
      const trans = parseFloat(s.getPropertyValue('--site-3d-translate')) || 8
      return { rot, trans }
    }

    const setVars = (rx: number, ry: number, tx: number, ty: number) => {
      el.style.setProperty('--rx', rx.toFixed(2) + 'deg')
      el.style.setProperty('--ry', ry.toFixed(2) + 'deg')
      el.style.setProperty('--tx', tx.toFixed(2) + 'px')
      el.style.setProperty('--ty', ty.toFixed(2) + 'px')
    }

    const handlePointer = (clientX: number, clientY: number) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const x = (clientX - w / 2) / (w / 2)
      const y = (clientY - h / 2) / (h / 2)
      const { rot, trans } = getIntensity()
      const rx = y * rot * -1
      const ry = x * rot * -1
      const tx = x * trans
      const ty = y * trans
      setVars(rx, ry, tx, ty)
    }

    const handleMove = (e: MouseEvent) => handlePointer(e.clientX, e.clientY)
    const handleTouch = (e: TouchEvent) => {
      if (!e.touches || e.touches.length === 0) return
      const t = e.touches[0]
      handlePointer(t.clientX, t.clientY)
    }

    const handleLeave = () => setVars(0, 0, 0, 0)

    // Device orientation fallback for mobile devices
    const handleOrientation = (ev: DeviceOrientationEvent) => {
      if (ev.gamma == null || ev.beta == null) return
      const { rot, trans } = getIntensity()
      // gamma: left/right [-90,90], beta: front/back [-180,180]
      const ry = (ev.gamma / 90) * rot * -1
      const rx = (ev.beta / 180) * rot
      setVars(rx, ry, 0, 0)
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('touchmove', handleTouch, { passive: true })
    window.addEventListener('mouseleave', handleLeave)
    window.addEventListener('touchend', handleLeave)
    window.addEventListener('deviceorientation', handleOrientation)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('touchmove', handleTouch)
      window.removeEventListener('mouseleave', handleLeave)
      window.removeEventListener('touchend', handleLeave)
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  return (
    <div ref={ref} className="site-3d-root">
      {children}
    </div>
  )
}
