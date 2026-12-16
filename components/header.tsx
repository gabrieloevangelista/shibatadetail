"use client"

import type React from "react"
import { useState, useEffect, useCallback, memo } from "react"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { trackWhatsAppConversion } from "@/lib/whatsapp-tracking"

const ShibataLogo = ({ className }: { className?: string }) => (
  <img src="/shibata.png" alt="Shibata Premium Detail" className={className} />
)

const navItems = [
  { name: "Início", href: "/pagina-inicial" },
  { name: "Sobre", href: "/sobre" },
  { name: "Serviços", href: "/servicos" },
  { name: "Curso", href: "/curso" },
  { name: "Galeria", href: "/galeria" },
  { name: "Contato", href: "/contato" },
]

export const Header = memo(function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault()
      const targetId = href.substring(1)
      const targetElement = document.getElementById(targetId)
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" })
      }
    }
  }, [])

  const handleWhatsAppClick = () => {
    const whatsappUrl = "https://wa.me/5541998760734?text=Olá! Gostaria de agendar um serviço de estética automotiva na Shibata Premium Detail."
    trackWhatsAppConversion(whatsappUrl)
  }

  const handleWhatsAppKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleWhatsAppClick()
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full px-6 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-black/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "py-4 bg-black/30 backdrop-blur-md border-b border-white/[0.04]"
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link
            href="/pagina-inicial"
            className="hover:opacity-85 focus:opacity-85 transition-opacity rounded"
          >
            <ShibataLogo className="h-[58px] md:h-[64px] w-auto transition-all duration-300" />
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-2" role="navigation" aria-label="Navegação principal">
          <div className="flex items-center gap-1 mr-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  prefetch={true}
                  onClick={(e) => handleScroll(e, item.href)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 outline-none ${
                    isActive
                      ? "text-primary"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>
          <Button
            className="bg-primary text-white hover:bg-primary/90 focus:bg-primary/90 px-6 py-2.5 rounded-xl text-sm font-semibold shadow-[0_0_24px_rgba(255,26,26,0.28)] hover:shadow-[0_0_32px_rgba(255,26,26,0.45)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            onClick={handleWhatsAppClick}
            onKeyDown={handleWhatsAppKeyDown}
          >
            Agendar Serviço
          </Button>
        </nav>
      </div>
    </header>
  )
})
