import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const processSteps = [
  {
    step: "01",
    title: "Preparação",
    description: "Lavagem completa e descontaminação da superfície para máxima aderência",
  },
  {
    step: "02",
    title: "Aplicação da Cera",
    description: "Aplicação uniforme de cera premium com movimentos circulares controlados",
  },
  {
    step: "03",
    title: "Tempo de Cura",
    description: "Aguardo do tempo ideal para a cera formar uma camada protetora eficaz",
  },
  {
    step: "04",
    title: "Remoção",
    description: "Remoção cuidadosa dos resíduos com microfibra de alta qualidade",
  },
  {
    step: "05",
    title: "Inspeção Final",
    description: "Verificação da uniformidade e aplicação de quick detailer se necessário",
  },
]

export default function EnceramentoPage() {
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
                  Brilho e Proteção
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
                  Enceramento e Proteção
                </h1>
                <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed">
                  Proteção superior com ceras premium que realçam o brilho natural da pintura e criam uma barreira
                  contra agentes externos por até 6 meses.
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
                  src="/red-sports-car-waxing-protection-service.jpg"
                  alt="Enceramento Profissional"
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
                <h2 className="text-3xl font-bold tracking-tight text-white">Processo de Enceramento</h2>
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

          {/* Types of Wax */}
          <AnimatedSection delay={0.15}>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8 text-center">
                Tipos de Cera Disponíveis
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Cera Sintética</h3>
                  <p className="text-sm text-white/60 mb-4">Proteção duradoura com facilidade de aplicação</p>
                  <ul className="text-sm text-white/75 space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Durabilidade: 3-4 meses
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Resistente à água
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Brilho intenso
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-primary/50 bg-primary/[0.06] p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Cera de Carnaúba</h3>
                  <p className="text-sm text-white/70 mb-4">Brilho natural incomparável e profundidade única</p>
                  <ul className="text-sm text-white/85 space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Durabilidade: 2-3 meses
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Brilho natural
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Profundidade excepcional
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Selante Híbrido</h3>
                  <p className="text-sm text-white/60 mb-4">Combinação perfeita de durabilidade e brilho</p>
                  <ul className="text-sm text-white/75 space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Durabilidade: 4-6 meses
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Resistência UV
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" strokeWidth={1.75} />
                      Fácil manutenção
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Pricing */}
          <AnimatedSection delay={0.2}>
            <div className="rounded-3xl border border-white/[0.1] bg-[#101014]/90 p-7 sm:p-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                Valores
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8">Investimento</h2>
              <div className="grid md:grid-cols-3 gap-5 mb-8">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Cera Sintética</h3>
                  <div className="text-3xl font-bold text-white tabular-nums mb-2">R$ 200</div>
                  <p className="text-white/55 text-xs">+ Lavagem Premium</p>
                </div>
                <div className="rounded-2xl border border-primary/60 bg-primary/[0.08] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Cera de Carnaúba</h3>
                  <div className="text-3xl font-bold text-primary tabular-nums mb-2">R$ 280</div>
                  <p className="text-white/65 text-xs">+ Lavagem Premium</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Selante Híbrido</h3>
                  <div className="text-3xl font-bold text-white tabular-nums mb-2">R$ 350</div>
                  <p className="text-white/55 text-xs">+ Lavagem Premium</p>
                </div>
              </div>
              <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                <Button className="group bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-6 h-auto rounded-xl text-base font-semibold shadow-[0_0_28px_rgba(255,26,26,0.3)] w-full sm:w-auto">
                  <span>Agendar Agora</span>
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
