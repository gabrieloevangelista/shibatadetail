"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqData = [
  {
    question: "O que é o Shibata Premium Detail e para quem é indicado?",
    answer:
      "O Shibata Premium Detail é uma empresa especializada em estética automotiva premium, oferecendo serviços de lavagem, detalhamento interno, polimento, vitrificação e PPF para todos os tipos de veículos. Nossos serviços são ideais para proprietários que valorizam a aparência e conservação de seus automóveis.",
  },
  {
    question: "Quais produtos são utilizados nos serviços?",
    answer:
      "Utilizamos apenas produtos de alta qualidade e marcas reconhecidas no mercado automotivo. Nossos produtos de limpeza, polimento e proteção são importados e específicos para cada tipo de superfície, garantindo resultados superiores e duradouros.",
  },
  {
    question: "Vocês oferecem atendimento domiciliar?",
    answer:
      "NÃO ATENDEMOS em domicílio. Todos os nossos serviços são realizados em nossa oficina especializada, onde temos todo o equipamento e estrutura necessária para garantir a máxima qualidade dos serviços.",
  },
  {
    question: "O que está incluído no plano Básico?",
    answer:
      "O plano Básico inclui lavagem externa completa, aspiração interna básica, limpeza de vidros, aplicação de pneu pretinho e 1 lavagem por mês. É perfeito para quem quer manter o carro limpo com um investimento acessível.",
  },
  {
    question: "Vocês trabalham com carros de todas as marcas?",
    answer:
      "Sim, atendemos veículos de todas as marcas e modelos, desde carros populares até veículos de luxo e esportivos. Nossa equipe é treinada para trabalhar com diferentes tipos de pintura e acabamentos, garantindo o melhor cuidado para cada veículo.",
  },
  {
    question: "Qual o horário de funcionamento?",
    answer:
      "Funcionamos de segunda à sexta das 8:30 às 18:00 e aos sábados das 09:00 às 13:00. Para agendamentos e informações, entre em contato pelo WhatsApp para resposta imediata ou pelo e-mail shibataesteticaatm@hotmail.com.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

const FAQItem = ({ question, answer, isOpen, onToggle }: FAQItemProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    onToggle()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div
      className={`w-full rounded-2xl border transition-all duration-300 cursor-pointer ${
        isOpen
          ? "bg-white/[0.05] border-primary/40"
          : "bg-white/[0.025] border-white/[0.08] hover:border-white/[0.16] hover:bg-white/[0.04]"
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${question.slice(0, 20)}`}
    >
      <div className="w-full px-5 sm:px-6 py-5 flex justify-between items-center gap-5 text-left">
        <div className="flex-1 text-white text-sm sm:text-base font-medium leading-6 break-words">{question}</div>
        <div className="flex justify-center items-center">
          <ChevronDown
            className={`w-5 h-5 text-white/60 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "rotate-0"}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </div>
      <div
        id={`faq-answer-${question.slice(0, 20)}`}
        className={`overflow-hidden transition-all duration-300 ease-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}
        aria-hidden={!isOpen}
      >
        <div className={`px-5 sm:px-6 ${isOpen ? "pb-5 pt-0" : "pb-0 pt-0"}`}>
          <div className="text-white/65 text-sm font-normal leading-relaxed break-words border-t border-white/[0.07] pt-4">
            {answer}
          </div>
        </div>
      </div>
    </div>
  )
}

export function FAQSection() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())
  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }
  return (
    <section className="w-full py-12 md:py-20 px-5 sm:px-6 relative flex flex-col justify-center items-center">
      <div className="self-stretch mb-10 flex flex-col justify-center items-center gap-3 text-center relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Dúvidas Comuns
        </span>
        <h2 className="w-full max-w-[520px] text-white text-3xl sm:text-4xl font-bold tracking-tight">
          Perguntas Frequentes
        </h2>
        <p className="text-white/65 text-sm sm:text-base max-w-xl">
          Tudo que você precisa saber sobre nossos serviços de estética automotiva premium.
        </p>
      </div>
      <div className="w-full max-w-2xl flex flex-col justify-start items-start gap-3.5 relative z-10">
        {faqData.map((faq, index) => (
          <FAQItem key={index} {...faq} isOpen={openItems.has(index)} onToggle={() => toggleItem(index)} />
        ))}
      </div>
    </section>
  )
}
