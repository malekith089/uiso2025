import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { CountdownTimer } from "./components/countdown-timer"
import { VisionMission } from "./components/vision-mission"
import { CompetitionsOverview } from "./components/competitions-overview"
import { PrizePool } from "./components/prize-pool"
import { TestimonialsCarousel } from "./components/testimonials-carousel"

export const metadata = {
  title: "Tentang UISO 2026",
  description: "Pelajari lebih lanjut tentang UI Science Olympiad 2026",
}

export default function TentangPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-light/20 via-white to-pink/10">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28%29-3GEmiRvBZ7zwzUbhZJG3YF2xnSBidU.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-purple-dark/40 via-transparent to-transparent"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mascot%20%28Fire%20Elemental%29-MU9fGoX3VnbCF0NeWFz2lzMXCLoLEt.jpeg"
              alt="Fire Elemental Mascot"
              width={200}
              height={200}
              className="w-32 sm:w-40 h-auto drop-shadow-2xl animate-bounce"
            />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 gradient-text">
            UI Science Olympiad
          </h1>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-purple-dark mb-6">
            2026
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto mb-12 leading-relaxed">
            Kompetisi sains tingkat nasional yang menghadirkan pengalaman belajar yang menakjubkan melalui tema
            Elemental yang menginspirasi inovasi dan kreativitas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">Daftar Sekarang</button>
            <button className="btn-secondary">Pelajari Lebih Lanjut</button>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange to-red/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white">Hitung Mundur Fase</h2>
          <CountdownTimer />
        </div>
      </section>

      {/* What is UISO */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-purple-dark">Apa itu UISO?</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                UI Science Olympiad adalah platform kompetisi sains terpadu yang menghadirkan berbagai cabang
                lomba mulai dari Biology, Chemistry, Physics, hingga Astronomy dan Informatics.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Dengan tema "Elemental" yang terinspirasi dari film Pixar, UISO 2026 menghadirkan pengalaman
                kompetisi yang tidak hanya menguji pengetahuan tetapi juga kreativitas dan inovasi peserta.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ribuan siswa dari seluruh Indonesia berkompetisi untuk menunjukkan bakat mereka dan meraih hadiah
                menarik.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/placeholder.svg?height=400&width=400"
                alt="UISO 2026"
                width={400}
                height={400}
                className="rounded-2xl shadow-2xl w-full max-w-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <VisionMission />

      {/* Our Competitions */}
      <CompetitionsOverview />

      {/* Prize Pool */}
      <PrizePool />

      {/* Testimonials */}
      <TestimonialsCarousel />

      <Footer />
    </main>
  )
}
