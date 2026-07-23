"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqs: FAQItem[] = [
  {
    category: "Umum",
    question: "Apa itu UISO 2026?",
    answer:
      "UISO (UI Science Olympiad) 2026 adalah kompetisi sains nasional tingkat SMA yang diselenggarakan oleh Universitas Indonesia. Kompetisi ini dirancang untuk mengembangkan minat dan bakat siswa dalam bidang sains dan teknologi dengan tema 'Unleash Your Science Potential'.",
  },
  {
    category: "Umum",
    question: "Siapa saja yang bisa mendaftar?",
    answer:
      "Siswa SMA kelas X, XI, dan XII dari seluruh Indonesia dapat mendaftar. Pendaftaran dapat dilakukan secara individu atau dalam tim (maksimal 3 orang untuk kategori tertentu).",
  },
  {
    category: "Pendaftaran",
    question: "Kapan pendaftaran dibuka?",
    answer:
      "Pendaftaran UISO 2026 dibuka pada tanggal 15 Januari 2026 dan ditutup pada tanggal 28 Februari 2026. Daftar melalui website resmi UISO dengan mengisi formulir pendaftaran lengkap.",
  },
  {
    category: "Pendaftaran",
    question: "Berapa biaya pendaftaran?",
    answer: "Biaya pendaftaran adalah Rp 250.000 per peserta. Biaya ini tidak termasuk biaya transportasi dan akomodasi untuk peserta yang datang ke lokasi final.",
  },
  {
    category: "Kompetisi",
    question: "Berapa banyak kategori kompetisi?",
    answer:
      "UISO 2026 memiliki 7 kategori: Fisika, Kimia, Biologi, Astronomi, Sains Data, Inovasi Teknologi, dan Olimpiade Sains Terpadu.",
  },
  {
    category: "Kompetisi",
    question: "Bagaimana format perlombaan?",
    answer:
      "Kompetisi terdiri dari beberapa tahap: penyisihan (tertulis), semifinal (praktikum/eksperimen), dan final (presentasi). Setiap kategori mungkin memiliki format yang sedikit berbeda.",
  },
  {
    category: "Hadiah",
    question: "Berapa total hadiah UISO 2026?",
    answer:
      "Total hadiah UISO 2026 adalah lebih dari Rp 500 juta yang dibagikan untuk semua kategori kompetisi. Juara 1 menerima Rp 150 juta, Juara 2 Rp 100 juta, dan Juara 3 Rp 75 juta.",
  },
  {
    category: "Hadiah",
    question: "Apakah ada hadiah untuk peserta yang tidak masuk final?",
    answer:
      "Ya, peserta yang lolos ke semifinal tetap mendapatkan sertifikat dan goodie bag. Hadiah uang tunai hanya untuk peserta yang masuk final dan juara.",
  },
  {
    category: "Teknis",
    question: "Apa yang perlu saya persiapkan?",
    answer:
      "Persiapkan diri dengan belajar materi sains sesuai kategori yang dipilih. Ikuti try-out dan bimbingan pra-kompetisi jika tersedia. Pastikan dokumen pendaftaran lengkap dan siap.",
  },
  {
    category: "Teknis",
    question: "Di mana lokasi pelaksanaan final?",
    answer:
      "Grand Final UISO 2026 akan diadakan di Kampus Universitas Indonesia, Depok pada tanggal 15-16 Mei 2026. Lokasi spesifik akan diumumkan di kemudian hari.",
  },
]

export default function FAQPage() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const categories = Array.from(new Set(faqs.map((faq) => faq.category)))

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="min-h-[40vh] flex items-center justify-center bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28%29-3GEmiRvBZ7zwzUbhZJG3YF2xnSBidU.jpeg')",
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-heading">
              Pertanyaan Umum
            </h1>
            <p className="text-xl text-neutral-700">Temukan jawaban untuk pertanyaan Anda tentang UISO 2026</p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-12 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 rounded-full bg-fire/10 text-fire font-semibold hover:bg-fire hover:text-white transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>

            {/* FAQ Items */}
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-neutral-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="w-full px-6 py-4 flex items-center justify-between bg-neutral-50 hover:bg-neutral-100 transition-colors"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <span className="inline-block px-3 py-1 bg-fire/20 text-fire text-xs font-semibold rounded-full mt-1">
                        {faq.category}
                      </span>
                      <span className="text-left font-semibold text-foreground">{faq.question}</span>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 transition-transform ml-4 ${
                        expandedIndex === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedIndex === idx && (
                    <div className="px-6 py-4 bg-white border-t border-neutral-200">
                      <p className="text-neutral-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="mt-16 bg-fire/10 border-2 border-fire rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-3">Masih punya pertanyaan?</h3>
              <p className="text-neutral-700 mb-6">
                Hubungi kami melalui email atau media sosial resmi UISO untuk bantuan lebih lanjut.
              </p>
              <a
                href="mailto:info@uiso.org"
                className="inline-block px-6 py-2 bg-fire text-white rounded-lg font-semibold hover:bg-fire-dark transition-colors"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
