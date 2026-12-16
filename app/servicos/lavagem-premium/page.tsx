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
    title: "Pré-Lavagem",
    description: "Remoção de sujeira pesada e descontaminação inicial com produtos específicos",
  },
  {
    step: "02",
    title: "Lavagem Técnica",
    description: "Método dos dois baldes com shampoo neutro pH balanceado para preservar a pintura",
  },
  {
    step: "03",
    title: "Descontaminação",
    description: "Remoção de contaminantes ferrosos e orgânicos com clay bar e produtos químicos",
  },
  {
    step: "04",
    title: "Secagem",
    description: "Secagem com toalhas de microfibra premium e ar comprimido filtrado",
  },
  {
    step: "05",
    title: "Finalização",
    description: "Aplicação de quick detailer e inspeção final de qualidade",
  },
]

const benefits = [
  {
    title: "Preservação da Pintura",
    description: "Técnicas que não agridem o verniz, mantendo o brilho original",
  },
  {
    title: "Remoção Completa de Contaminantes",
    description: "Eliminação de poluição, resina de árvore e outros contaminantes",
  },
  {
    title: "Produtos Premium",
    description: "Utilizamos apenas produtos de marcas reconhecidas mundialmente",
  },
]

export default function LavagemPremiumPage() {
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
                  Serviço Premium
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
                  Lavagem Completa Premium
                </h1>
                <p className="text-base sm:text-lg text-white/70 mb-8 leading-relaxed">
                  Nossa lavagem premium utiliza técnicas profissionais e produtos de alta qualidade para garantir a
                  máxima proteção e brilho da pintura do seu veículo.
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
                  src="/iloveimg-resized/ -26.jpg"
                  alt="Lavagem Premium Shibata"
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
                <h2 className="text-3xl font-bold tracking-tight text-white">Nosso Processo</h2>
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
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">
                Benefícios da Lavagem Premium
              </h2>
              <ul className="grid md:grid-cols-3 gap-6">
                {benefits.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                    <div>
                      <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-white/65 leading-relaxed">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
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
                  <h3 className="text-base font-semibold text-white mb-2">Carro Pequeno</h3>
                  <div className="text-3xl font-bold text-white tabular-nums mb-2">R$ 250</div>
                  <p className="text-white/55 text-xs">Até 4 metros</p>
                </div>
                <div className="rounded-2xl border border-primary/60 bg-primary/[0.08] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Carro Médio</h3>
                  <div className="text-3xl font-bold text-primary tabular-nums mb-2">R$ 350</div>
                  <p className="text-white/65 text-xs">4 a 4,5 metros</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
                  <h3 className="text-base font-semibold text-white mb-2">Carro Grande/SUV</h3>
                  <div className="text-3xl font-bold text-white tabular-nums mb-2">R$ 450</div>
                  <p className="text-white/55 text-xs">Acima de 4,5 metros</p>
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
