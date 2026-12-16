import { Star } from "lucide-react"

interface Testimonial {
  quote: string
  name: string
  featured?: boolean
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Fiz o curso com o Shibata e hoje tenho uma das melhores lojas da cidade. Profissional de confiança total, pode fazer o curso sem medo. O cara é ponta firme e ensina com excelência!",
    name: "Passok de Paula",
    featured: true,
  },
  {
    quote:
      "Um privilégio participar do curso com o Shibata. Depois do curso você vai ver os carros com outra visão e muito mais profissionalismo. Parabéns pelo espaço e empenho!",
    name: "Auto Mecanica Bordignon",
  },
  {
    quote:
      "Curso incrível! Ministrado em situação real. Instrutores sempre acompanhando e explicando cada etapa detalhadamente. Foi 100% prático.",
    name: "Vanderlei Bitner",
  },
  {
    quote:
      "Foi o melhor investimento! Excelentes profissionais que sabem explicar e tirar dúvidas. Recomendo tanto para cursos quanto serviços. Trabalho excelente!",
    name: "Alanys Jhany Camargo",
  },
  {
    quote:
      "Melhor escola de detalhamento de Curitiba! Graças ao Professor Shibata tenho minha empresa. Aprendi rápido todos os processos para um trabalho de excelência!",
    name: "Ivo Bacci",
  },
  {
    quote:
      "A melhor experiência que já tive! Descobri coisas que nunca tinha ouvido falar. Ótimo aprendizado com um grande profissional. Super recomendo!",
    name: "João Paulo",
  },
  {
    quote:
      "Vim do Amapá só para fazer o curso na Shibata Premium Detail. Lá tem o melhor tratamento e o melhor aprendizado que existe!",
    name: "Reis.r",
    featured: true,
  },
]

const TestimonialCard = ({ quote, name, featured }: Testimonial) => (
  <div
    className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 ${
      featured
        ? "border border-primary/40 bg-gradient-to-b from-primary/[0.08] to-white/[0.02]"
        : "border border-white/[0.08] bg-white/[0.025] hover:border-white/[0.15]"
    }`}
  >
    <p className={`text-white/85 leading-relaxed ${featured ? "text-base sm:text-lg" : "text-sm sm:text-base"}`}>
      “{quote}”
    </p>
    <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.07]">
      <span className="text-sm font-semibold text-white">{name}</span>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" strokeWidth={1.5} />
        ))}
      </div>
    </div>
  </div>
)

export function TestimonialGridSection() {
  return (
    <section className="w-full px-5 sm:px-6 overflow-hidden flex flex-col justify-start py-10 md:py-16">
      <div className="self-stretch mb-10 md:mb-12 flex flex-col justify-center items-center gap-3 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Avaliações Reais
        </span>
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
          Clientes e Alunos Satisfeitos
        </h2>
        <p className="text-white/65 text-sm sm:text-base max-w-xl leading-relaxed">
          Veja o que dizem os proprietários e profissionais que confiam no trabalho e na metodologia da Shibata Premium Detail.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
        <div className="flex flex-col gap-5">
          <TestimonialCard {...testimonials[0]} />
          <TestimonialCard {...testimonials[1]} />
        </div>
        <div className="flex flex-col gap-5">
          <TestimonialCard {...testimonials[2]} />
          <TestimonialCard {...testimonials[3]} />
          <TestimonialCard {...testimonials[4]} />
        </div>
        <div className="flex flex-col gap-5">
          <TestimonialCard {...testimonials[5]} />
          <TestimonialCard {...testimonials[6]} />
        </div>
      </div>
    </section>
  )
}
