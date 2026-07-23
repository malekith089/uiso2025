import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-cover bg-center relative overflow-hidden"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28UISO%20Main%29-dTKMkeQct2AFWGWCmMEthJKUL0GFtB.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/20"></div>

          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="mb-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo%20UISO%202026-DWYjPobaHAUARvpuaJaah6kvyNbxU8.jpeg"
                alt="UISO 2026 Logo"
                className="h-32 mx-auto mb-6"
              />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-heading">
              UISO 2026
            </h1>
            <p className="text-xl md:text-2xl text-secondary font-medium mb-8">
              Unleash Your Science Potential
            </p>
            <p className="text-base md:text-lg text-foreground max-w-2xl mx-auto mb-12">
              Kompetisi sains nasional tingkat SMA yang menghadirkan tantangan dan peluang untuk mengembangkan minat dan bakat di bidang sains dan teknologi.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/tentang"
                className="px-8 py-3 bg-fire text-white rounded-lg font-semibold hover:bg-fire-dark transition-colors"
              >
                Pelajari Lebih Lanjut
              </Link>
              <Link
                href="/lomba"
                className="px-8 py-3 bg-white text-fire border-2 border-fire rounded-lg font-semibold hover:bg-fire/10 transition-colors"
              >
                Lihat Kompetisi
              </Link>
            </div>

            {/* Mascots */}
            <div className="mt-16 flex gap-8 justify-center flex-wrap">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mascot%20%28Fire%20Elemental%29-MU9fGoX3VnbCF0NeWFz2lzMXCLoLEt.jpeg"
                alt="Fire Elemental Mascot"
                className="h-40 object-contain"
              />
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Mascot%20%28Water%20Elemental%29-9KIQFuPnGB3kyIB7oIUq13DNLhnYB1.jpeg"
                alt="Water Elemental Mascot"
                className="h-40 object-contain"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-neutral-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading">
              Jelajahi UISO 2026
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Tentang Card */}
              <Link
                href="/tentang"
                className="group bg-white rounded-lg p-8 shadow hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-fire/10 rounded-lg mb-4 flex items-center justify-center group-hover:bg-fire/20 transition-colors">
                  <span className="text-3xl">ℹ️</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Tentang UISO</h3>
                <p className="text-neutral-600">
                  Pelajari lebih lanjut tentang visi, misi, dan sejarah UI Science Olympiad.
                </p>
              </Link>

              {/* Lomba Card */}
              <Link
                href="/lomba"
                className="group bg-white rounded-lg p-8 shadow hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-water/10 rounded-lg mb-4 flex items-center justify-center group-hover:bg-water/20 transition-colors">
                  <span className="text-3xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Kompetisi</h3>
                <p className="text-neutral-600">
                  Temukan berbagai kategori kompetisi dan persyaratan mengikuti UISO 2026.
                </p>
              </Link>

              {/* Timeline Card */}
              <Link
                href="/rangkaian-acara"
                className="group bg-white rounded-lg p-8 shadow hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-lg mb-4 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <span className="text-3xl">📅</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">Rangkaian Acara</h3>
                <p className="text-neutral-600">
                  Lihat jadwal lengkap dan timeline dari fase pendaftaran hingga pengumuman pemenang.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
