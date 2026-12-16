import type { ComponentType } from "react"
import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Car, Droplets, Layers, Shield, Sparkles } from "lucide-react"

interface ServiceItem {
  id: string
  title: string
  description: string
  image: string
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>
}

const services: ServiceItem[] = [
  {
    id: "lavagem-premium",
    title: "Lavagem Completa Premium",
    description:
      "Lavagem externa técnica com produtos de alta qualidade. Carro pequeno R$ 250, médio R$ 350, grande/SUV/caminhonete R$ 450.",
    image: "/iloveimg-resized/ -26.jpg",
    Icon: Droplets,
  },
  {
    id: "detalhamento-interno",
    title: "Detalhamento Interno",
    description:
      "Básica R$ 380 (forro de teto, bancos), Média R$ 580 (higienização completa), Completa R$ 750 (com revitalização e hidratação).",
    image: "/iloveimg-resized/ -29.jpg",
    Icon: Sparkles,
  },
  {
    id: "polimento",
    title: "Polimento e Correção",
    description: "Polimento Leve R$ 500, Técnico R$ 1.200. Remoção de riscos e restauração do brilho original.",
    image: "/iloveimg-resized/-03.jpg",
    Icon: Layers,
  },
  {
    id: "vitrificacao",
    title: "Vitrificação Cerâmica",
    description: "Proteção cerâmica de alta durabilidade para pintura e vidros. Valor sob consulta.",
    image: "/iloveimg-resized/ -09.jpg",
    Icon: Shield,
  },
  {
    id: "ppf",
    title: "Aplicação de PPF",
    description:
      "Paint Protection Film. Kit básico (maçaneta, coluna), Kit frontal (para-choque, capô), Kit full (completo). Valor sob consulta.",
    image: "/iloveimg-resized/ -17.jpg",
    Icon: Car,
  },
]

const ServiceCard = ({ title, description, image, Icon, id }: ServiceItem) => (
  <Link href={`/servicos/${id}`} prefetch={true} className="block group h-full">
    <div className="h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] flex flex-col justify-between hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300">
      <div className="p-6 sm:p-7 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center text-primary group-hover:border-primary/40 transition-colors">
            <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <ArrowUpRight
            className="w-5 h-5 text-white/35 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            strokeWidth={1.5}
          />
        </div>
        <h2 className="text-xl font-semibold text-white tracking-tight">{title}</h2>
        <p className="text-sm text-white/65 leading-relaxed">{description}</p>
      </div>

      <div className="h-56 relative overflow-hidden border-t border-white/[0.07]">
        <Image
          src={image || "/placeholder.svg"}
          alt={`${title} - Serviço de estética automotiva da Shibata Premium Detail`}
          width={600}
          height={320}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
      </div>
    </div>
  </Link>
)

export default function ServicosPage() {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      <main className="pt-28 md:pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <AnimatedSection delay={0.05}>
            <div className="text-center mb-12 md:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                Catálogo Completo
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Nossos Serviços
              </h1>
              <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                Serviços premium de estética automotiva com técnicas avançadas e produtos de alta qualidade.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {services.map((service, index) => (
              <AnimatedSection
                key={service.id}
                delay={0.1 + index * 0.05}
                className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}
              >
                <ServiceCard {...service} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </main>

      <AnimatedSection className="relative z-10 max-w-[1320px] mx-auto mt-8 md:mt-12" delay={0.1}>
        <FooterSection />
      </AnimatedSection>
    </div>
  )
}
