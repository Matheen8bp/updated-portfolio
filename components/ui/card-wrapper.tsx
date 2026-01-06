import type React from "react"

interface CardWrapperProps {
  children: React.ReactNode
  className?: string
}

export function CardWrapper({ children, className = "" }: CardWrapperProps) {
  return (
    <div
      className={`rounded-lg p-6 border border-white/6 bg-slate-900/30 backdrop-blur-sm shadow-lg text-slate-100 ${className}`}
    >
      {children}
    </div>
  )
}

