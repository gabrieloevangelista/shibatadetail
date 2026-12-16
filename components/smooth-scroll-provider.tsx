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
  ScrollTrigger.config({ ignoreMobileResize: true })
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
      lerp: 0.085,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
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
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(rafId)
  }, [pathname])

  // Fluid GSAP Text Mask reveals across headings & lead paragraphs
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (prefersReducedMotion) return

      const viewportHeight = window.innerHeight

      // 1. Hero Headings (h1) — crisp GPU text mask reveal
      const heroHeadings = gsap.utils.toArray<HTMLElement>("h1")
      heroHeadings.forEach((heading) => {
        gsap.fromTo(
          heading,
          {
            y: 30,
            opacity: 0,
            clipPath: "inset(0% 0% 100% 0%)",
            force3D: true,
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.85,
            ease: "power4.out",
            force3D: true,
            clearProps: "transform,opacity,clipPath",
          }
        )
      })

      // 2. Section Headings (h2) & main paragraphs — text mask on scroll
      const textElements = gsap.utils.toArray<HTMLElement>(
        "main h2, main > div > div > p, header section p, section > div > h2, section > div > p"
      )

      const seen = new Set<HTMLElement>()
      textElements.forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)

        const rect = el.getBoundingClientRect()
        const isAboveFold = rect.top < viewportHeight * 0.9
        const isHeading = el.tagName === "H2"

        if (isAboveFold) {
          gsap.fromTo(
            el,
            {
              y: isHeading ? 26 : 18,
              opacity: 0,
              clipPath: isHeading ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 40% 0%)",
              force3D: true,
            },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.75,
              delay: isHeading ? 0.08 : 0.14,
              ease: "power4.out",
              force3D: true,
              clearProps: "transform,opacity,clipPath",
            }
          )
        } else {
          gsap.fromTo(
            el,
            {
              y: isHeading ? 28 : 20,
              opacity: 0,
              clipPath: isHeading ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 35% 0%)",
              force3D: true,
            },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.8,
              ease: "power4.out",
              force3D: true,
              clearProps: "transform,opacity,clipPath",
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
