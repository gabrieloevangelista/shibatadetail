import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="w-full py-12 md:py-20 px-5 sm:px-6 relative flex flex-col justify-center items-center">
      <div className="w-full max-w-4xl mx-auto rounded-3xl border border-white/[0.1] bg-[#101014]/90 backdrop-blur-xl p-8 sm:p-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-80 h-56 rounded-full bg-primary/15 blur-[90px]" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Agendamento Direto
          </span>
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Seu Veículo Impecável
          </h2>
          <p className="text-white/65 text-sm sm:text-base max-w-xl leading-relaxed mb-4">
            Transforme seu veículo com nossos serviços premium de estética automotiva. Qualidade, confiança e resultados
            que superam expectativas.
          </p>
          <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button className="group bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-6 h-auto text-base font-semibold rounded-xl shadow-[0_0_32px_rgba(255,26,26,0.35)] hover:shadow-[0_0_44px_rgba(255,26,26,0.5)] hover:-translate-y-0.5 transition-all w-full sm:w-auto">
              <span>Agendar Serviço</span>
              <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
