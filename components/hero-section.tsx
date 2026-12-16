"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Header } from "./header"
import Link from "next/link"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!bgRef.current || !sectionRef.current) return
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (prefersReducedMotion) return

      gsap.to(bgRef.current, {
        yPercent: 18,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center justify-center text-center relative overflow-hidden py-0 px-4 w-full h-[650px] lg:h-[740px] md:px-0 bg-[#09090b]"
    >
      {/* GPU-accelerated Parallax Background */}
      <div
        ref={bgRef}
        className="absolute -inset-y-20 inset-x-0 bg-cover bg-center bg-no-repeat will-change-transform pointer-events-none"
        style={{
          backgroundImage: "url('/bg.jpg')",
        }}
      />
      {/* Dark atmospheric gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.62) 50%, rgba(0, 0, 0, 0.84) 100%)",
        }}
      />

      {/* Header positioned at top of hero container */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <Header />
      </div>

      <div className="flex-1 flex flex-col items-center relative z-10 max-w-lg md:max-w-[780px] px-4 pt-24 justify-center my-0 mx-0 gap-4 md:pt-12">
        <h1 className="text-white text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.15] py-0 my-0">
          Excelência em Detalhamento Automotivo
        </h1>
        <p className="text-white/75 text-base lg:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
          Cuidamos de cada detalhe de seu veículo. Proteção, beleza e valorização em cada serviço.
        </p>

        <div className="flex flex-col sm:flex-row gap-3.5 mt-4 w-full sm:w-auto">
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-5 h-auto rounded-xl font-semibold text-base hover:-translate-y-0.5 transition-all w-full sm:w-auto"
            onClick={() =>
              window.open(
                "https://wa.me/5541998760734?text=Olá! Gostaria de agendar um serviço de estética automotiva na Shibata Premium Detail.",
                "_blank",
              )
            }
          >
            Agendar Serviço
          </Button>
          <Link href="/curso" className="w-full sm:w-auto">
            <Button
              variant="outline"
              className="px-8 py-5 h-auto rounded-xl font-semibold text-base w-full sm:w-auto bg-black/40 backdrop-blur-md border-white/20 text-white hover:bg-white hover:text-black transition-all"
            >
              Conhecer Cursos
            </Button>
          </Link>
        </div>
      </div>

      {/* Overlay gradiente suave multi-stop para transição contínua sem corte */}
      <div
        className="absolute inset-x-0 bottom-0 h-56 md:h-64 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(9, 9, 11, 0) 0%, rgba(9, 9, 11, 0.35) 38%, rgba(9, 9, 11, 0.8) 72%, #09090b 100%)",
        }}
      />
    </section>
  )
}
