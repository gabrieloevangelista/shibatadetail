"use client"

import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import { openWhatsAppWithTracking } from "@/lib/whatsapp-tracking"
import { GraduatesCarousel } from "@/components/graduates-carousel"
import { CustomVideoPlayer } from "@/components/custom-video-player"
import {
  ArrowRight,
  BadgeCheck,
  BookMarked,
  Check,
  CreditCard,
  Gift,
  Headset,
  Layers,
  Shield,
} from "lucide-react"

const courseModules = [
  {
    number: "01",
    title: "Fundamentos do Detalhamento",
    topics: ["Teórica", "Tipos de sujeira", "Produtos e ferramentas", "Segurança no trabalho"],
  },
  {
    number: "02",
    title: "Lavagem Técnica",
    topics: ["Lavagem de motor", "Técnicas de lavagem", "Descontaminação", "Remoção de chuva ácida"],
  },
  {
    number: "03",
    title: "Polimento e Correção",
    topics: [
      "Polimento e restauração de farol",
      "Técnicas de polimento",
      "Técnica de lixamento em repintura",
      "Acabamento perfeito",
    ],
  },
  {
    number: "04",
    title: "Proteção e Vitrificação",
    topics: [
      "Ceras e selantes",
      "Vitrificação cerâmica",
      "Cristalização de vidro",
      "Vitrificação de plásticos externos",
    ],
  },
  {
    number: "05",
    title: "Interior e Detalhes",
    topics: [
      "Limpeza de estofados",
      "Vitrificação de couro",
      "Hidratação de couros",
      "Vitrificação de plásticos internos",
      "Limpeza de vidros",
    ],
  },
  {
    number: "06",
    title: "Empreendedorismo",
    topics: [
      "Como abrir seu negócio",
      "Precificação",
      "Indicação de marketing digital",
      "Fidelização de clientes",
    ],
  },
]

const benefits = [
  {
    icon: BadgeCheck,
    title: "Certificado Reconhecido",
    description: "Certificado de conclusão reconhecido no mercado de estética automotiva",
  },
  {
    icon: BookMarked,
    title: "Material Didático Completo",
    description: "Apostila digital, vídeos exclusivos e acesso ao grupo VIP no WhatsApp",
  },
  {
    icon: Headset,
    title: "Suporte Pós-Curso",
    description: "Acompanhamento VITALÍCIO para tirar dúvidas e orientações de negócio",
  },
  {
    icon: Layers,
    title: "Treinamento Prático Extra",
    description: "3 dias de treinamento prático acompanhando nossa equipe no dia a dia da empresa",
  },
  {
    icon: Shield,
    title: "Cortesia PPF",
    description: "Cortesia: aplicação de PPF em colunas e conchas de maçaneta",
  },
]

const stats = [
  { value: "20+", label: "Anos de Mercado" },
  { value: "30h", label: "Carga Horária Prática" },
  { value: "2.000+", label: "Alunos Formados" },
]

export default function CursoPage() {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      {/* Ambient radial lighting */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-12%] left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-primary/[0.08] blur-[120px]" />
      </div>

      <main className="pt-28 md:pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          {/* Hero Section & Video */}
          <AnimatedSection delay={0.05}>
            <div className="text-center mb-12 md:mb-16">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.08] pt-4">
                Curso Profissional de{" "}
                <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                  Detalhamento
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
                Aprenda as técnicas mais avançadas de estética automotiva com Ronaldo Shibata e transforme sua paixão
                por carros em uma profissão lucrativa.
              </p>

              {/* Video and Graduates Showcase */}
              <div className="mt-10 md:mt-12 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 w-full max-w-6xl mx-auto">
                {/* Video Column */}
                <div className="w-full max-w-[320px] sm:max-w-[340px] md:max-w-[360px] flex-shrink-0 mx-auto lg:mx-0">
                  <div className="p-1.5 rounded-[22px] bg-gradient-to-b from-white/[0.14] via-white/[0.04] to-transparent shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                    <CustomVideoPlayer
                      src="/apresentacao%20shibata.mp4"
                      autoPlayPreview={true}
                    />
                  </div>
                </div>

                {/* Desktop-only Graduates Column */}
                <div className="hidden lg:flex flex-col justify-center flex-1 min-w-0 text-left overflow-hidden">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    Comunidade Shibata
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
                    Nossos Alunos Formados
                  </h2>
                  <p className="text-white/65 mb-6 text-sm md:text-base leading-relaxed max-w-xl">
                    Veja alguns dos nossos alunos que concluíram o curso e receberam certificação profissional em
                    detalhamento automotivo.
                  </p>
                  <div className="w-full overflow-hidden rounded-2xl">
                    <GraduatesCarousel />
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Main Content Flow */}
          <div className="space-y-20 md:space-y-24">
            {/* Primary CTA */}
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col items-center gap-3">
                <Button
                  className="group bg-primary text-primary-foreground hover:bg-primary/90 px-9 py-6 h-auto text-lg font-semibold rounded-xl w-full sm:w-auto shadow-[0_0_40px_rgba(255,26,26,0.35)] hover:shadow-[0_0_52px_rgba(255,26,26,0.5)] hover:-translate-y-0.5 transition-all duration-300"
                  onClick={() =>
                    openWhatsAppWithTracking(
                      "5541998760734",
                      "Olá! Quero me inscrever no curso profissional de detalhamento. Gostaria de mais informações.",
                      true
                    )
                  }
                >
                  <span>Inscrever-se Agora</span>
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <span className="text-xs text-white/50">
                  Atendimento direto no WhatsApp com a equipe Shibata
                </span>
              </div>
            </AnimatedSection>

            {/* Course Overview & Authority Metrics */}
            <AnimatedSection delay={0.15}>
              <div className="max-w-4xl mx-auto">
                <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-7 sm:p-10 md:p-12 text-center relative overflow-hidden">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                    Metodologia Comprovada
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-5">
                    Por que escolher nosso curso?
                  </h2>
                  <p className="text-white/70 mb-4 max-w-2xl mx-auto leading-relaxed">
                    Com mais de 20 anos de experiência no mercado, Ronaldo Shibata desenvolveu uma metodologia única que
                    combina teoria sólida com prática intensiva.
                  </p>
                  <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
                    Nosso curso é reconhecido como um dos mais completos do Brasil, formando profissionais capacitados
                    para atuar no mercado premium de estética automotiva.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-9 pt-8 border-t border-white/[0.08]">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-4 rounded-2xl bg-black/35 border border-white/[0.06] flex flex-col items-center justify-center"
                      >
                        <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight tabular-nums">
                          {stat.value}
                        </div>
                        <div className="text-xs uppercase tracking-wider text-white/55 mt-1.5 font-medium">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Course Modules */}
            <AnimatedSection delay={0.2}>
              <div>
                <div className="text-center mb-10 md:mb-12">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                    Grade Completa
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                    Conteúdo Programático
                  </h2>
                  <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
                    Do fundamento ao acabamento de alto padrão e gestão do seu próprio negócio.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {courseModules.map((module) => (
                    <div
                      key={module.number}
                      className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-6 sm:p-7 hover:border-primary/40 hover:bg-white/[0.04] transition-all duration-300"
                    >
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                          {module.title}
                        </h3>
                        <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                          {module.number}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {module.topics.map((topic, idx) => (
                          <li key={idx} className="flex items-center gap-3 text-sm text-white/75">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Benefits */}
            <AnimatedSection delay={0.25}>
              <div>
                <div className="text-center mb-10 md:mb-12">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                    Diferenciais Inclusos
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                    O que você recebe
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon
                    const colSpanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3"
                    return (
                      <div
                        key={benefit.title}
                        className={`${colSpanClass} rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-7 flex flex-col items-start text-left hover:border-white/[0.18] hover:bg-white/[0.04] transition-all duration-300`}
                      >
                        <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-5 text-primary">
                          <Icon className="w-5 h-5" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">
                          {benefit.title}
                        </h3>
                        <p className="text-white/65 text-sm leading-relaxed">{benefit.description}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

            {/* Graduates Gallery (Mobile/Tablet only) */}
            <AnimatedSection delay={0.3} className="lg:hidden">
              <div>
                <div className="text-center mb-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                    Comunidade Shibata
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight text-white mb-3">Nossos Alunos Formados</h2>
                  <p className="text-white/65 text-sm max-w-xl mx-auto">
                    Veja alguns dos nossos alunos que concluíram o curso e receberam certificação profissional em
                    detalhamento automotivo.
                  </p>
                </div>
                <GraduatesCarousel />
              </div>
            </AnimatedSection>

            {/* Final CTA Section (Investimento & Bônus) */}
            <AnimatedSection delay={0.35}>
              <div className="rounded-3xl border border-white/[0.1] bg-[#101014]/90 backdrop-blur-xl p-6 sm:p-10 md:p-12 max-w-4xl mx-auto text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] relative overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-primary/15 blur-[90px]" />

                <div className="mb-9 relative z-10">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                    Investimento
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">
                    Garanta sua Vaga
                  </h2>
                  <p className="text-white/65 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                    Investimento que se paga em poucos serviços. Nossos alunos relatam retorno do investimento em menos
                    de 30 dias após a conclusão do curso.
                  </p>
                </div>

                {/* Pricing Hierarchy: Parcelamento em 1º plano, À vista em 2º plano */}
                <div className="grid md:grid-cols-12 gap-5 mb-8 relative z-10 text-left items-stretch">
                  {/* Parcelamento no Cartão — Destaque Principal */}
                  <div className="md:col-span-7 rounded-2xl border border-primary/60 bg-gradient-to-b from-primary/[0.12] via-black/70 to-black/80 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_0_40px_rgba(255,26,26,0.14)]">
                    <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/20 blur-3xl" />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="text-xs uppercase font-semibold tracking-wider text-white/80">
                          Parcelamento no Cartão
                        </span>
                        <span className="text-xs font-semibold text-primary">
                          Sem juros
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-xl sm:text-2xl font-semibold text-white/80">10x de</span>
                        <span className="text-5xl sm:text-6xl font-black text-white tracking-tight tabular-nums">
                          R$ 180
                        </span>
                      </div>

                      <p className="text-sm text-white/65 mb-6">
                        Total de R$ 1.800 sem juros no cartão de crédito
                      </p>
                    </div>

                    <div className="relative z-10 text-xs sm:text-sm text-white/90 space-y-2 border-t border-white/15 pt-4">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.5} />
                        <span>Facilidade de pagamento em até 10x sem juros</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" strokeWidth={1.75} />
                        <span>Acesso completo ao curso + todos os bônus inclusos</span>
                      </div>
                    </div>
                  </div>

                  {/* Pagamento à Vista — Segundo Plano */}
                  <div className="md:col-span-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 flex flex-col justify-between hover:border-white/[0.16] transition-all">
                    <div>
                      <span className="text-xs uppercase font-medium tracking-wider text-white/50 block mb-3">
                        Ou à Vista
                      </span>

                      <div className="flex items-baseline gap-1.5 mb-2">
                        <span className="text-base text-white/55">R$</span>
                        <span className="text-3xl sm:text-4xl font-bold text-white/90 tracking-tight tabular-nums">
                          1.600
                        </span>
                      </div>

                      <p className="text-xs text-white/55 mb-5 leading-relaxed">
                        via Pix ou dinheiro no ato da inscrição
                      </p>
                    </div>

                    <div className="text-xs text-white/65 space-y-2 border-t border-white/[0.08] pt-4">
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-white/50 flex-shrink-0" strokeWidth={1.75} />
                        <span>Desconto de R$ 200 no pagamento único</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bônus Exclusivos Box */}
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 sm:p-6 mb-9 relative z-10 text-left">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                    <Gift className="w-4 h-4 text-primary" strokeWidth={1.5} />
                    <span>Bônus ao Concluir o Treinamento</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm text-white/85">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>
                        <strong className="text-white">3 dias de treinamento prático</strong> acompanhando nossa equipe
                        no dia a dia da empresa
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>
                        <strong className="text-white">Cortesia especial:</strong> aplicação de PPF em colunas e conchas
                        de maçaneta
                      </span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center relative z-10">
                  <Button
                    className="group bg-primary text-primary-foreground hover:bg-primary/90 px-10 py-6 h-auto text-base sm:text-lg font-semibold rounded-xl shadow-[0_0_32px_rgba(255,26,26,0.35)] hover:shadow-[0_0_44px_rgba(255,26,26,0.5)] hover:-translate-y-0.5 transition-all w-full sm:w-auto"
                    onClick={() =>
                      openWhatsAppWithTracking(
                        "5541998760734",
                        "Olá! Quero me inscrever no curso profissional de detalhamento e garantir minha vaga.",
                        true
                      )
                    }
                  >
                    <span>Inscrever-se Agora</span>
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </main>

      <AnimatedSection className="relative z-10 max-w-[1320px] mx-auto mt-8 md:mt-12" delay={0.1}>
        <FooterSection />
      </AnimatedSection>
    </div>
  )
}
