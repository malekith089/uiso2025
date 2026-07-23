"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Testimonial {
  name: string
  school: string
  text: string
  category: string
  avatar: string
}

export default function TestimonialCarousel() {
  const testimonials: Testimonial[] = [
    {
      name: "Andi Wijaya",
      school: "SMA 1 Jakarta",
      category: "Fisika",
      text: "UISO 2025 memberikan saya pengalaman luar biasa. Kompetisi ini tidak hanya tentang menang, tapi juga tentang belajar dari sesama peserta berbakat.",
      avatar: "👨‍🎓",
    },
    {
      name: "Siti Nurhaliza",
      school: "SMA 2 Bandung",
      category: "Kimia",
      text: "Soal-soal UISO sangat menantang dan membuat saya berpikir lebih dalam. Tim juri sangat profesional dan supportif.",
      avatar: "👩‍🎓",
    },
    {
      name: "Rinto Harahap",
      school: "SMA 3 Surabaya",
      category: "Biologi",
      text: "Menjadi finalis UISO adalah salah satu pencapaian terbaik saya. Networking dengan peserta lain sangat berharga untuk masa depan.",
      avatar: "👨‍🎓",
    },
    {
      name: "Dina Kusuma",
      school: "SMA 1 Yogyakarta",
      category: "Astronomi",
      text: "Infrastruktur dan panitia UISO sangat bagus. Event ini benar-benar well-organized dan memorable.",
      avatar: "👩‍🎓",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsToShow, setItemsToShow] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      setItemsToShow(window.innerWidth < 768 ? 1 : 3)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const getVisibleTestimonials = () => {
    const items = []
    for (let i = 0; i < itemsToShow; i++) {
      items.push(testimonials[(currentIndex + i) % testimonials.length])
    }
    return items
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-heading">
          Testimoni Peserta
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto text-lg">
          Dengarkan pengalaman peserta sebelumnya yang telah merasakan manfaat dari kompetisi UISO
        </p>

        {/* Carousel Container */}
        <div className="relative">
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {getVisibleTestimonials().map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-neutral-50 border border-neutral-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{testimonial.avatar}</span>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-neutral-600">{testimonial.school}</p>
                    <span className="inline-block text-xs bg-fire/10 text-fire px-2 py-1 rounded mt-1">
                      {testimonial.category}
                    </span>
                  </div>
                </div>
                <p className="text-neutral-700 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>

          {/* Navigation - Hide on mobile for now */}
          <div className="hidden sm:flex justify-center gap-4 items-center">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-fire text-white hover:bg-fire-dark transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === currentIndex ? "bg-fire" : "bg-neutral-300"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-fire text-white hover:bg-fire-dark transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex sm:hidden justify-center gap-2 mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  idx === currentIndex ? "bg-fire" : "bg-neutral-300"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
