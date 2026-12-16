import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Beaker, Check, Droplets, Sparkles, Sun, X } from "lucide-react"

const processSteps = [
  {
    step: "01",
    title: "Preparação Completa",
    description: "Lavagem técnica, descontaminação e polimento para superfície perfeita",
  },
  {
    step: "02",
    title: "Aplicação Base",
    description: "Primeira camada de coating cerâmico aplicada com precisão milimétrica",
  },
  {
    step: "03",
    title: "Cura Controlada",
    description: "Processo de cura em ambiente controlado para máxima aderência",
  },
  {
    step: "04",
    title: "Segunda Camada",
    description: "Aplicação da segunda camada para durabilidade e brilho superiores",
  },
  {
    step: "05",
    title: "Inspeção e Garantia",
    description: "Verificação final e emissão de certificado de garantia",
  },
]

const benefits = [
  {
    title: "Proteção UV",
    description: "Bloqueia 99% dos raios UV prejudiciais à pintura",
    icon: Sun,
  },
  {
    title: "Hidrofobicidade",
    description: "Efeito repelente à água facilita a limpeza",
    icon: Droplets,
  },
  {
    title: "Resistência Química",
    description: "Proteção contra chuva ácida e contaminantes",
    icon: Beaker,
  },
  {
    title: "Brilho Duradouro",
    description: "Mantém o brilho intenso por anos",
    icon: Sparkles,
  },
]

export default function VitrificacaoPage() {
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
                  Proteção Cerâmica
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
                  Vitrificação Cerâmica
                </h1>
                <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed">
                  A mais avançada proteção para seu veículo. Coating cerâmico de última geração que oferece proteção
                  superior por até 5 anos com garantia.
                </p>
                <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                  <Button className="group bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 h-auto rounded-xl text-base font-semibold shadow-[0_0_28px_rgba(255,26,26,0.3)] w-full sm:w-auto">
                    <span>Agendar Serviço</span>
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
                  </Button>
                </Link>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <Image
                  src="/iloveimg-resized/ -09.jpg"
                  alt="Vitrificação Cerâmica"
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
                <h2 className="text-3xl font-bold tracking-tight text-white">Processo de Vitrificação</h2>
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
                  Vantagens
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-white">Benefícios da Vitrificação</h2>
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

          {/* Comparison */}
          <AnimatedSection delay={0.2}>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8 text-center">
                Vitrificação vs Cera Tradicional
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7">
                  <h3 className="text-xl font-semibold text-white/80 mb-5">Cera Tradicional</h3>
                  <ul className="space-y-3 text-sm text-white/60">
                    <li className="flex items-center gap-2.5">
                      <X className="w-4 h-4 text-white/40 flex-shrink-0" strokeWidth={1.75} />
                      Durabilidade: 2-6 meses
                    </li>
                    <li className="flex items-center gap-2.5">
                      <X className="w-4 h-4 text-white/40 flex-shrink-0" strokeWidth={1.75} />
                      Proteção limitada
                    </li>
                    <li className="flex items-center gap-2.5">
                      <X className="w-4 h-4 text-white/40 flex-shrink-0" strokeWidth={1.75} />
                      Requer reaplicação frequente
                    </li>
                    <li className="flex items-center gap-2.5">
                      <X className="w-4 h-4 text-white/40 flex-shrink-0" strokeWidth={1.75} />
                      Brilho temporário
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-primary/50 bg-primary/[0.06] p-6 sm:p-7">
                  <h3 className="text-xl font-semibold text-white mb-5">Vitrificação Cerâmica</h3>
                  <ul className="space-y-3 text-sm text-white/85">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Durabilidade: 3-5 anos
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Proteção máxima
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Manutenção mínima
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                      Brilho duradouro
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
              <h2 className="text-3xl font-bold tracking-tight text-white mb-6">Investimento</h2>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 max-w-xl mx-auto mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">Vitrificação Cerâmica</h3>
                <div className="text-3xl font-bold text-primary mb-3">Valor sob consulta</div>
                <p className="text-white/60 text-sm mb-6">
                  O valor varia conforme o tamanho do veículo, estado da pintura e tipo de coating escolhido.
                </p>
                <ul className="text-left text-sm text-white/80 space-y-2.5 max-w-xs mx-auto">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                    Avaliação gratuita da pintura
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                    Orçamento personalizado
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                    Garantia de até 5 anos
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                    Certificado de aplicação
                  </li>
                </ul>
              </div>
              <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                <Button className="group bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-6 h-auto rounded-xl text-base font-semibold shadow-[0_0_28px_rgba(255,26,26,0.3)] w-full sm:w-auto">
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
