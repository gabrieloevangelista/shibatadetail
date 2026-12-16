import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { ContactForm } from "@/components/contact-form"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "R. Brasílio Itiberê, 2361 - Eurocar Select",
    subtitle: "Curitiba, PR",
  },
  {
    icon: Phone,
    title: "Telefone",
    content: "(41) 99876-0734",
    subtitle: "WhatsApp resposta imediata",
  },
  {
    icon: Clock,
    title: "Horário de Funcionamento",
    content: "Segunda a Sexta: 8:30 às 18:00",
    subtitle: "Sábado: 09:00 às 13:00",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "shibataesteticaatm@hotmail.com",
    subtitle: "Resposta em até 24h",
  },
]

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      <main className="pt-28 md:pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          {/* Hero Section */}
          <AnimatedSection delay={0.05}>
            <div className="text-center mb-12 md:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                Atendimento
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Entre em Contato
              </h1>
              <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                Estamos prontos para atender você e transformar seu veículo. Agende seu serviço ou tire suas dúvidas.
              </p>
            </div>
          </AnimatedSection>

          {/* Contact Info Cards */}
          <AnimatedSection delay={0.1}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <div
                    key={info.title}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-sm p-6 flex flex-col items-start text-left hover:border-white/[0.16] transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-4 text-primary">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1.5">{info.title}</h3>
                    {info.title === "E-mail" ? (
                      <a
                        href={`mailto:${info.content}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/80 font-medium hover:text-primary transition-colors break-all"
                      >
                        {info.content}
                      </a>
                    ) : info.title === "Telefone" ? (
                      <a
                        href={`tel:${info.content.replace(/[^0-9]/g, "")}`}
                        className="text-sm text-white/80 font-medium hover:text-primary transition-colors"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-sm text-white/80 font-medium">{info.content}</p>
                    )}
                    <p className="text-white/50 text-xs mt-1">{info.subtitle}</p>
                  </div>
                )
              })}
            </div>
          </AnimatedSection>

          {/* Contact Form and Map */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <AnimatedSection delay={0.15}>
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-7 sm:p-9">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">Envie sua Mensagem</h2>
                <p className="text-sm text-white/65 mb-8 leading-relaxed">
                  Preencha o formulário abaixo e entraremos em contato o mais breve possível para agendar seu serviço ou
                  responder suas dúvidas.
                </p>
                <ContactForm />
              </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={0.2}>
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-7 sm:p-9 h-full flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">Nossa Localização</h2>
                  <p className="text-sm text-white/65 mb-6 leading-relaxed">
                    Estamos localizados na Eurocar Select, um espaço dedicado aos amantes de carros premium.
                  </p>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.0234567890123!2d-49.2734567890123!3d-25.4567890123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDI3JzI0LjQiUyA0OcKwMTYnMjQuNCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
                <div className="mt-6 p-5 bg-black/35 border border-white/[0.07] rounded-2xl">
                  <h3 className="text-white font-semibold text-sm mb-1.5">Como Chegar</h3>
                  <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                    Localizado na R. Brasílio Itiberê, 2361, dentro da Eurocar Select. Estacionamento gratuito
                    disponível no local.
                  </p>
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
