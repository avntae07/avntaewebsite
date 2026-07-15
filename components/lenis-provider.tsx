"use client"

import { ReactLenis } from "lenis/react"
import type { ReactNode } from "react"

interface LenisProviderProps {
  children: ReactNode
}

export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.6,
        smoothWheel: true,
        wheelMultiplier: 0.8,
        touchMultiplier: 1.6,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  )
}
