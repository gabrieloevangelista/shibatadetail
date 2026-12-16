import { Star } from "lucide-react"

interface CourseTestimonial {
  quote: string
  name: string
  source?: "Google"
  featured?: boolean
}

const column1: CourseTestimonial[] = [
  {
    quote:
      "Mais do que ensinar técnicas e processos, o que mais me chamou atenção foi o compromisso em realmente entregar conhecimento e compartilhar informações que fazem diferença no crescimento profissional. Em nenhum momento senti preocupação de empurrar equipamento — o Shibata mostrou como trabalhar e fazer adaptações para cada profissional evoluir dentro da sua realidade. Isso demonstra experiência e respeito por quem está começando.",
    name: "Diego Maki",
    source: "Google",
    featured: true,
  },
  {
    quote:
      "Curso de detalhamento, polimento e vitrificação excelente, possuem espaço ótimo, fornecem as melhores ferramentas e a equipe muito competente.",
    name: "Bruno Sette",
    source: "Google",
  },
]

const column2: CourseTestimonial[] = [
  {
    quote:
      "Realizei o curso de estética automotiva, foram 3 dias de aprendizagem. Todas as dúvidas que eu tinha consegui tirar, o pessoal do treinamento sempre dando atenção e não deixando de atender cada aluno. Quero agradecer ao Ronaldo Shibata, João Vitor, Mateus e toda a equipe.",
    name: "Julio Cesar Ximenes",
    source: "Google",
  },
  {
    quote:
      "Fiz o curso com o Shibata e hoje tenho uma das melhores lojas da cidade. Profissional de confiança total, pode fazer o curso sem medo. O cara é ponta firme e ensina com excelência!",
    name: "Passok de Paula",
    source: "Google",
  },
  {
    quote:
      "Curso incrível! Ministrado em situação real. Instrutores sempre acompanhando e explicando cada etapa detalhadamente. Foi 100% prático.",
    name: "Vanderlei Bitner",
    source: "Google",
  },
]

const column3: CourseTestimonial[] = [
  {
    quote:
      "A equipe demonstrou alto nível de profissionalismo, com excelente didática e domínio técnico do conteúdo apresentado. O curso é bem estruturado e detalhado, facilitando a compreensão mesmo em tópicos mais complexos.",
    name: "Rodrigo Lopes",
    source: "Google",
  },
  {
    quote:
      "Melhor escola de detalhamento de Curitiba! Graças ao Professor Shibata tenho minha empresa. Aprendi rápido todos os processos para um trabalho de excelência!",
    name: "Ivo Bacci",
    source: "Google",
  },
  {
    quote:
      "Vim do Amapá só para fazer o curso na Shibata Premium Detail. Lá tem o melhor tratamento e o melhor aprendizado que existe!",
    name: "Reis.r",
    source: "Google",
  },
]

function TestimonialCard({ quote, name, source, featured }: CourseTestimonial) {
  return (
    <div
      className={`rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors duration-300 ${
        featured
          ? "border border-primary/40 bg-gradient-to-b from-primary/[0.08] to-white/[0.02]"
          : "border border-white/[0.08] bg-white/[0.025] hover:border-white/[0.16]"
      }`}
    >
      <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">“{quote}”</p>
      <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.07]">
        <div>
          <div className="text-sm font-semibold text-white">{name}</div>
          {source && <div className="text-[11px] text-white/45 mt-0.5">Avaliação verificada • {source}</div>}
        </div>
        <div className="flex gap-0.5 flex-shrink-0" aria-label="5 de 5 estrelas">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" strokeWidth={1.5} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function CourseTestimonials() {
  return (
    <section aria-labelledby="course-testimonials-heading">
      <div className="text-center mb-10 md:mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
          Avaliações no Google
        </span>
        <h2
          id="course-testimonials-heading"
          className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3"
        >
          O que dizem nossos alunos
        </h2>
        <div className="flex items-center justify-center gap-2 text-sm text-white/70">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" strokeWidth={1.5} />
            ))}
          </div>
          <span className="font-semibold text-white tabular-nums">4,9</span>
          <span className="text-white/40">•</span>
          <span>93 avaliações no Google</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
        <div className="flex flex-col gap-5">
          {column1.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
        <div className="flex flex-col gap-5">
          {column2.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
        <div className="flex flex-col gap-5">
          {column3.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
