"use client"

import type { HTMLAttributes, ReactNode } from "react"
import { memo, useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

interface AnimatedSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  delay?: number
}

export const AnimatedSection = memo(function AnimatedSection({
  children,
  className,
  delay = 0,
  ...props
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (prefersReducedMotion) return

      const rect = el.getBoundingClientRect()
      const isAboveFold = rect.top < window.innerHeight * 0.92

      if (isAboveFold) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: Math.min(delay, 0.25),
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
          }
        )
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, force3D: true },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: Math.min(delay, 0.15),
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        )
      }
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className={className} {...props}>
      {children}
    </div>
  )
})
