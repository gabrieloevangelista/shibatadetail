import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { BadgeCheck, BookMarked, Heart, MapPin } from "lucide-react"
import Image from "next/image"

const pillars = [
  {
    icon: BadgeCheck,
    title: "Excelência",
    description: "Buscar sempre a perfeição em cada detalhe, superando expectativas.",
  },
  {
    icon: BookMarked,
    title: "Educação",
    description: "Formar profissionais qualificados através de cursos especializados.",
  },
  {
    icon: Heart,
    title: "Paixão",
    description: "Amor genuíno pelo que fazemos, tratando cada veículo com dedicação.",
  },
]

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      <main className="pt-28 md:pt-32 pb-16" role="main">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-16">
          <AnimatedSection delay={0.05}>
            <section className="text-center" aria-labelledby="main-heading">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                Nossa Trajetória
              </span>
              <h1 id="main-heading" className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
                Sobre a Shibata Premium Detail
              </h1>
              <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                Excelência em estética automotiva com mais de 20 anos de experiência em Curitiba.
              </p>
            </section>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <section
              className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center"
              aria-labelledby="history-heading"
            >
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                <Image
                  src="/iloveimg-resized/ -06.jpg"
                  alt="Workshop Shibata Premium Detail"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              <article className="space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block">
                  Quem Somos
                </span>
                <h2 id="history-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Nossa História
                </h2>
                <p className="text-white/70 leading-relaxed">
                  A Shibata Premium Detail nasceu da paixão por transformar veículos em verdadeiras obras de arte. Com
                  mais de duas décadas de experiência no mercado de estética automotiva, desenvolvemos técnicas exclusivas
                  que garantem resultados excepcionais.
                </p>
                <p className="text-white/70 leading-relaxed">
                  Nosso fundador, Ronaldo Shibata, é reconhecido nacionalmente por sua expertise em detalhamento
                  automotivo e por formar os melhores profissionais do setor através de cursos especializados.
                </p>
                <p className="text-white/70 leading-relaxed">
                  Utilizamos apenas produtos premium e equipamentos de última geração para garantir que cada veículo
                  receba o tratamento que merece.
                </p>
              </article>
            </section>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <section
              className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-7 sm:p-10"
              aria-labelledby="mission-heading"
            >
              <div className="text-center mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
                  Valores
                </span>
                <h2 id="mission-heading" className="text-3xl font-bold tracking-tight text-white">
                  Nossa Missão
                </h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-white/[0.07] bg-black/30 p-6 flex flex-col items-start text-left"
                    >
                      <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-5 text-primary">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">{pillar.title}</h3>
                      <p className="text-sm text-white/65 leading-relaxed">{pillar.description}</p>
                    </div>
                  )
                })}
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <section
              className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-7 sm:p-10 text-center"
              aria-labelledby="location-heading"
            >
              <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mx-auto mb-4 text-primary">
                <MapPin className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h2 id="location-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                Localização
              </h2>
              <p className="text-white/90 font-medium mb-5">R. Brasílio Itiberê, 2361 - Eurocar Select • Curitiba, PR</p>
              <div className="bg-black/30 border border-white/[0.07] rounded-2xl p-5 max-w-2xl mx-auto">
                <p className="text-sm text-white/65 leading-relaxed">
                  Estamos localizados em um espaço moderno e equipado com a melhor infraestrutura para atender veículos
                  de todos os portes com máxima qualidade.
                </p>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </main>

      <AnimatedSection className="relative z-10 max-w-[1320px] mx-auto mt-8 md:mt-12" delay={0.1}>
        <FooterSection />
      </AnimatedSection>
    </div>
  )
}
