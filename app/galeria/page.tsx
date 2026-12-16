"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { FooterSection } from "@/components/footer-section"
import { AnimatedSection } from "@/components/animated-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    category: "polimento",
    title: "Trabalho Realizado",
    description: "Serviço de polimento executado com excelência",
    image: "/iloveimg-resized/-01.jpg",
  },
  {
    id: 2,
    category: "polimento",
    title: "Trabalho Realizado",
    description: "Serviço de polimento executado com excelência",
    image: "/iloveimg-resized/-02.jpg",
  },
  {
    id: 3,
    category: "polimento",
    title: "Trabalho Realizado",
    description: "Serviço de polimento executado com excelência",
    image: "/iloveimg-resized/-03.jpg",
  },
  {
    id: 4,
    category: "polimento",
    title: "Trabalho Realizado",
    description: "Serviço de polimento executado com excelência",
    image: "/iloveimg-resized/-04.jpg",
  },
  {
    id: 5,
    category: "polimento",
    title: "Trabalho Realizado",
    description: "Serviço de polimento executado com excelência",
    image: "/iloveimg-resized/-05.jpg",
  },
  {
    id: 6,
    category: "vitrificacao",
    title: "Trabalho Realizado",
    description: "Serviço de vitrificação executado com excelência",
    image: "/iloveimg-resized/ -06.jpg",
  },
  {
    id: 7,
    category: "vitrificacao",
    title: "Trabalho Realizado",
    description: "Serviço de vitrificação executado com excelência",
    image: "/iloveimg-resized/ -07.jpg",
  },
  {
    id: 8,
    category: "vitrificacao",
    title: "Trabalho Realizado",
    description: "Serviço de vitrificação executado com excelência",
    image: "/iloveimg-resized/ -08.jpg",
  },
  {
    id: 9,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -09.jpg",
  },
  {
    id: 10,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -10.jpg",
  },
  {
    id: 11,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -11.jpg",
  },
  {
    id: 12,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -12.jpg",
  },
  {
    id: 13,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -13.jpg",
  },
  {
    id: 14,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -14.jpg",
  },
  {
    id: 15,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -15.jpg",
  },
  {
    id: 16,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -16.jpg",
  },
  {
    id: 17,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -17.jpg",
  },
  {
    id: 18,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -18.jpg",
  },
  {
    id: 19,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -19.jpg",
  },
  {
    id: 20,
    category: "lavagem",
    title: "Trabalho Realizado",
    description: "Serviço de lavagem executado com excelência",
    image: "/iloveimg-resized/ -20.jpg",
  },
  {
    id: 21,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/ -21.jpg",
  },
  {
    id: 22,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/-22.jpg",
  },
  {
    id: 23,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/ -23.jpg",
  },
  {
    id: 24,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/-24.jpg",
  },
  {
    id: 25,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/-25.jpg",
  },
  {
    id: 26,
    category: "interior",
    title: "Trabalho Realizado",
    description: "Serviço de detalhamento interno executado com excelência",
    image: "/iloveimg-resized/ -26.jpg",
  },
  {
    id: 27,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/-27.jpg",
  },
  {
    id: 28,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/-28.jpg",
  },
  {
    id: 29,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/ -29.jpg",
  },
  {
    id: 30,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/ -30.jpg",
  },
  {
    id: 31,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/ -31.jpg",
  },
  {
    id: 32,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/ -32.jpg",
  },
  {
    id: 33,
    category: "ppf",
    title: "Trabalho Realizado",
    description: "Serviço de PPF executado com excelência",
    image: "/iloveimg-resized/ -33.jpg",
  },
]

export default function GaleriaPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())

  const openSlideshow = (imageId: number) => {
    const index = galleryItems.findIndex(item => item.id === imageId)
    setCurrentImageIndex(index)
    setSelectedImage(imageId)
  }

  const closeSlideshow = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % galleryItems.length
    setCurrentImageIndex(nextIndex)
    setSelectedImage(galleryItems[nextIndex].id)
  }

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? galleryItems.length - 1 : currentImageIndex - 1
    setCurrentImageIndex(prevIndex)
    setSelectedImage(galleryItems[prevIndex].id)
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
    setSelectedImage(galleryItems[index].id)
  }

  const handleImageLoad = (imageId: number) => {
    setLoadedImages(prev => new Set([...prev, imageId]))
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!selectedImage) return
      
      switch (event.key) {
        case 'ArrowLeft':
          prevImage()
          break
        case 'ArrowRight':
          nextImage()
          break
        case 'Escape':
          closeSlideshow()
          break
      }
    }

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage, currentImageIndex])

  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      <Header />

      <main className="pt-28 md:pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <AnimatedSection delay={0.05}>
            <div className="text-center mb-12 md:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-3">
                Portfólio
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
                Galeria de Trabalhos
              </h1>
              <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed">
                Confira alguns dos nossos trabalhos realizados com excelência e dedicação.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryItems.map((item, index) => {
              const isLoaded = loadedImages.has(item.id)
              return (
                <AnimatedSection key={item.id} delay={Math.min(0.05 + index * 0.02, 0.4)}>
                  <div
                    className="relative aspect-square cursor-pointer group overflow-hidden rounded-xl border border-white/[0.08] hover:border-primary/40 transition-all duration-300"
                    onClick={() => openSlideshow(item.id)}
                  >
                    {!isLoaded && (
                      <div className="absolute inset-0 bg-white/[0.04] animate-pulse rounded-xl" />
                    )}
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={`Trabalho realizado pela Shibata Premium Detail`}
                      width={400}
                      height={400}
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        isLoaded ? "opacity-100 group-hover:scale-105" : "opacity-0"
                      }`}
                      onLoad={() => handleImageLoad(item.id)}
                      loading="lazy"
                    />
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </main>

      {/* Stats Section */}
      <AnimatedSection delay={0.2}>
        <div className="px-5 sm:px-6 mb-16">
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md p-8 sm:p-10 max-w-5xl mx-auto text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary block mb-2">
              Experiência Comprovada
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white mb-8">Nossos Números</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-black/35 border border-white/[0.07]">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums mb-1">2.000+</div>
                <div className="text-xs uppercase tracking-wider text-white/55">Veículos Atendidos</div>
              </div>
              <div className="p-5 rounded-2xl bg-black/35 border border-white/[0.07]">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums mb-1">20+</div>
                <div className="text-xs uppercase tracking-wider text-white/55">Anos de Experiência</div>
              </div>
              <div className="p-5 rounded-2xl bg-black/35 border border-white/[0.07]">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums mb-1">2.000+</div>
                <div className="text-xs uppercase tracking-wider text-white/55">Alunos Formados</div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link href="https://wa.me/5541998760734" target="_blank" rel="noopener noreferrer">
                <Button className="group bg-primary text-white hover:bg-primary/90 px-9 py-6 h-auto text-base font-semibold rounded-xl shadow-[0_0_32px_rgba(255,26,26,0.3)]">
                  <span>Agendar Serviço</span>
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

        {/* Slideshow Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="relative w-full h-full max-w-6xl max-h-[90vh] flex flex-col">
              {/* Close Button */}
              <button
                onClick={closeSlideshow}
                aria-label="Fechar"
                className="absolute top-4 right-4 z-10 text-white hover:text-primary transition-colors bg-white/10 border border-white/15 rounded-xl p-2.5"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>

              {/* Main Image Container */}
              <div className="flex-1 flex items-center justify-center relative min-h-0">
                {/* Previous Button */}
                <button
                  onClick={prevImage}
                  aria-label="Anterior"
                  className="absolute left-4 z-10 text-white hover:text-primary transition-colors bg-white/10 border border-white/15 rounded-xl p-3"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                </button>

                {/* Image */}
                <div className="w-full h-full flex items-center justify-center relative">
                  <Image
                    src={galleryItems[currentImageIndex]?.image || "/placeholder.svg"}
                    alt={`Trabalho ${currentImageIndex + 1} da galeria Shibata Premium Detail`}
                    width={1200}
                    height={800}
                    className="w-full h-full object-contain rounded-xl"
                    loading="lazy"
                  />
                </div>

                {/* Next Button */}
                <button
                  onClick={nextImage}
                  aria-label="Próxima"
                  className="absolute right-4 z-10 text-white hover:text-primary transition-colors bg-white/10 border border-white/15 rounded-xl p-3"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Image Counter */}
              <div className="absolute top-4 left-4 text-white/90 bg-white/10 border border-white/15 rounded-xl px-3.5 py-1.5 text-xs font-mono">
                {currentImageIndex + 1} / {galleryItems.length}
              </div>
            </div>
          </div>
        )}

        <AnimatedSection className="relative z-10 max-w-[1320px] mx-auto mt-8 md:mt-12" delay={0.1}>
          <FooterSection />
        </AnimatedSection>
      </div>
    )
  }
