import type { ComponentType } from "react"
import { ArrowUpRight, Car, Droplets, Layers, Shield, Sparkles } from "lucide-react"
import Link from "next/link"

interface BentoCardProps {
  title: string
  description: string
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>
  href: string
  className?: string
}

const BentoCard = ({ title, description, Icon, href, className = "" }: BentoCardProps) => (
  <Link href={href} prefetch={true} className={`block group ${className}`}>
    <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center text-primary group-hover:border-primary/40 transition-colors">
          <Icon className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <ArrowUpRight
          className="w-5 h-5 text-white/35 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
          strokeWidth={1.5}
        />
      </div>

      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-2">{title}</h3>
        <p className="text-sm text-white/65 leading-relaxed">{description}</p>
      </div>
    </div>
  </Link>
)

export function BentoSection() {
  const cards = [
    {
      title: "Lavagem Completa Premium",
      description: "Lavagem externa técnica com produtos de alta qualidade e proteção do verniz.",
      Icon: Droplets,
      href: "/servicos/lavagem-premium",
    },
    {
      title: "Detalhamento Interno",
      description: "Higienização completa de estofados, painéis, couros e acabamentos.",
      Icon: Sparkles,
      href: "/servicos/detalhamento-interno",
    },
    {
      title: "Polimento e Correção",
      description: "Remoção de riscos, hologramas e restauração do brilho original.",
      Icon: Layers,
      href: "/servicos/polimento",
    },
    {
      title: "Vitrificação Cerâmica",
      description: "Proteção cerâmica de alta durabilidade para pintura, plásticos e vidros.",
      Icon: Shield,
      href: "/servicos/vitrificacao",
    },
    {
      title: "Aplicação de PPF",
      description: "Paint Protection Film para máxima proteção contra impactos e riscos.",
      Icon: Car,
      href: "/servicos/ppf",
    },
  ]

  return (
    <section className="w-full px-5 sm:px-6 flex flex-col justify-center items-center overflow-visible bg-transparent">
      <div className="w-full py-8 md:py-14 relative flex flex-col justify-start items-start gap-8">
        <div className="self-stretch flex flex-col justify-center items-center gap-3 z-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Especialidades
          </span>
          <h2 className="w-full max-w-[760px] text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            Nossos Serviços Premium
          </h2>
          <p className="w-full max-w-[600px] text-white/65 text-base md:text-lg leading-relaxed">
            Oferecemos uma gama completa de serviços de estética automotiva para manter seu veículo sempre impecável e
            protegido.
          </p>
        </div>

        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 z-10">
          {cards.map((card, index) => (
            <BentoCard
              key={card.title}
              {...card}
              className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
