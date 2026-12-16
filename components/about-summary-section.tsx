import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function AboutSummarySection() {
  return (
    <AnimatedSection className="px-5 sm:px-6 py-12 md:py-16">
      <div className="max-w-4xl mx-auto rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-8 sm:p-10 md:p-12 text-center relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
          Tradição & Referência
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-5">
          Conheça a Shibata Premium Detail
        </h2>
        <p className="text-base md:text-lg text-white/70 mb-5 leading-relaxed max-w-2xl mx-auto">
          Com mais de 20 anos de experiência no mercado automotivo, a Shibata Premium Detail nasceu da paixão por
          transformar veículos em verdadeiras obras de arte. Fundada por Ronaldo Shibata, nossa empresa se tornou
          referência em estética automotiva premium, oferecendo serviços de alta qualidade e cursos profissionais que
          formam os melhores detailers do mercado.
        </p>
        <p className="text-sm md:text-base text-white/60 mb-8 max-w-2xl mx-auto leading-relaxed">
          Utilizamos apenas produtos e técnicas de última geração, garantindo resultados excepcionais que superam as
          expectativas dos nossos clientes mais exigentes.
        </p>
        <Link href="/sobre">
          <Button
            variant="outline"
            className="group px-7 py-5 h-auto rounded-xl border-white/15 bg-white/[0.03] text-white hover:bg-white hover:text-black"
          >
            <span>Conheça Nossa História Completa</span>
            <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
          </Button>
        </Link>
      </div>
    </AnimatedSection>
  )
}
