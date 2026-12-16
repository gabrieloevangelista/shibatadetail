import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check, Eye, FileText, RotateCcw, Shield } from "lucide-react"

const processSteps = [
  {
    step: "01",
    title: "Análise Técnica",
    description: "Avaliação completa da pintura e medição de espessura para aplicação perfeita",
  },
  {
    step: "02",
    title: "Preparação da Superfície",
    description: "Lavagem técnica, clay bar e polimento para superfície impecável",
  },
  {
    step: "03",
    title: "Corte Personalizado",
    description: "Corte preciso do filme usando templates específicos do veículo",
  },
  {
    step: "04",
    title: "Aplicação Profissional",
    description: "Instalação com técnicas avançadas e ferramentas especializadas",
  },
  {
    step: "05",
    title: "Acabamento Final",
    description: "Remoção de bolhas, alinhamento perfeito e inspeção de qualidade",
  },
]

const benefits = [
  {
    title: "Proteção Total",
    description: "Protege contra riscos, pedradas e desgaste natural",
    icon: Shield,
  },
  {
    title: "Invisível",
    description: "Transparência total, mantém a cor original",
    icon: Eye,
  },
  {
    title: "Auto-Regeneração",
    description: "Micro riscos desaparecem com calor do sol",
    icon: RotateCcw,
  },
  {
    title: "Garantia 10 Anos",
    description: "Cobertura completa contra defeitos e amarelamento",
    icon: FileText,
  },
]

export default function PPFPage() {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      <main className="pt-28 md:pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-16">
          {/* Hero Section */}
          <AnimatedSection delay={0.05}>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                  Proteção Definitiva
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
                  Paint Protection Film
                </h1>
                <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed">
                  A proteção definitiva para sua pintura. Filme transparente de poliuretano que preserva a beleza
                  original do seu veículo contra todos os tipos de danos.
                </p>
                <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                  <Button className="group bg-primary text-white hover:bg-primary/90 px-8 py-6 h-auto rounded-xl text-base font-semibold shadow-[0_0_28px_rgba(255,26,26,0.3)] w-full sm:w-auto">
                    <span>Agendar Serviço</span>
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
                  </Button>
                </Link>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <Image
                  src="/iloveimg-resized/ -17.jpg"
                  alt="Aplicação de PPF"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Process Steps */}
          <AnimatedSection delay={0.1}>
            <div>
              <div className="text-center mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                  Etapas
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-white">Processo de Aplicação PPF</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 hover:border-primary/40 transition-all"
                  >
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20 inline-block mb-4">
                      {step.step}
                    </span>
                    <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-white/65 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Benefits */}
          <AnimatedSection delay={0.15}>
            <div>
              <div className="text-center mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                  Diferenciais
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-white">Vantagens do PPF</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 flex flex-col items-start text-left"
                    >
                      <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-4 text-primary">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">{benefit.title}</h3>
                      <p className="text-white/65 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </AnimatedSection>

          {/* Coverage Options */}
          <AnimatedSection delay={0.2}>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8 text-center">Opções de Cobertura</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Kit Básico</h3>
                  <ul className="space-y-2.5 text-sm text-white/70">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Maçanetas
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Colunas de porta
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Entrada de portas
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-primary/50 bg-primary/[0.06] p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Kit Frontal</h3>
                  <ul className="space-y-2.5 text-sm text-white/85">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Para-choque dianteiro
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Capô completo
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Paralamas
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Faróis e retrovisores
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Kit Full</h3>
                  <ul className="space-y-2.5 text-sm text-white/70">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Veículo completo
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Todas as superfícies
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Proteção máxima
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Melhor custo-benefício
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Pricing */}
          <AnimatedSection delay={0.25}>
            <div className="rounded-3xl border border-white/[0.1] bg-[#101014]/90 p-7 sm:p-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                Orçamento
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8">Investimento</h2>
              <div className="grid md:grid-cols-3 gap-5 mb-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Kit Básico</h3>
                  <div className="text-xl font-bold text-primary mb-2">Valor sob consulta</div>
                  <p className="text-white/55 text-xs">Maçanetas, colunas e entrada de portas</p>
                </div>
                <div className="rounded-2xl border border-primary/60 bg-primary/[0.08] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Kit Frontal</h3>
                  <div className="text-xl font-bold text-primary mb-2">Valor sob consulta</div>
                  <p className="text-white/65 text-xs">Para-choque, capô, paralamas, farol, retrovisor</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Kit Full</h3>
                  <div className="text-xl font-bold text-primary mb-2">Valor sob consulta</div>
                  <p className="text-white/55 text-xs">Proteção completa do veículo</p>
                </div>
              </div>
              <p className="text-white/50 text-xs mb-8">
                *O valor varia conforme o modelo do veículo e complexidade da aplicação. Inclui garantia de 10 anos.
              </p>
              <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                <Button className="group bg-primary text-white hover:bg-primary/90 px-9 py-6 h-auto rounded-xl text-base font-semibold shadow-[0_0_28px_rgba(255,26,26,0.3)] w-full sm:w-auto">
                  <span>Agendar Serviço</span>
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </main>

      <AnimatedSection className="relative z-10 max-w-[1320px] mx-auto mt-8 md:mt-12" delay={0.1}>
        <FooterSection />
      </AnimatedSection>
    </div>
  )
}
