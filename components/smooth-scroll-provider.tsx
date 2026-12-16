"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  // Initialize Lenis smooth scrolling synchronized with GSAP ticker & ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on("scroll", ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
      lenis.off("scroll", ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Reset scroll to top on route change and refresh ScrollTrigger
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)
    return () => clearTimeout(timeout)
  }, [pathname])

  // GSAP text motion across headings and paragraphs on every page
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (prefersReducedMotion) return

      const viewportHeight = window.innerHeight

      // 1. Primary Hero Headings (h1) — smooth editorial reveal
      const heroHeadings = gsap.utils.toArray<HTMLElement>("h1")
      heroHeadings.forEach((heading) => {
        gsap.fromTo(
          heading,
          { y: 36, opacity: 0, clipPath: "inset(0 0 18% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
          }
        )
      })

      // 2. Section Headings (h2) and intro paragraphs — immediate if above fold, ScrollTrigger if below
      const textElements = gsap.utils.toArray<HTMLElement>(
        "main h2, main > div > div > p, header section p, section > div > h2, section > div > p"
      )

      const seen = new Set<HTMLElement>()
      textElements.forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)

        const rect = el.getBoundingClientRect()
        const isAboveFold = rect.top < viewportHeight * 0.9

        if (isAboveFold) {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              delay: el.tagName === "P" ? 0.15 : 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          )
        } else {
          gsap.fromTo(
            el,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          )
        }
      })
    },
    { scope: containerRef, dependencies: [pathname], revertOnUpdate: true }
  )

  return <div ref={containerRef}>{children}</div>
}
