import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function LombaPage() {
  const competitions = [
    {
      name: "Fisika",
      icon: "⚛️",
      description: "Menguji pemahaman konsep fisika modern dan klasik",
      requirements: ["Siswa SMA kelas X-XII", "Individu atau tim max 3 orang"],
      roundFormat: ["Penyisihan tertulis 90 menit", "Semifinal praktikum 120 menit", "Final presentasi"],
      prizePool: "₹150 Juta",
    },
    {
      name: "Kimia",
      icon: "🧪",
      description: "Kompetisi sains mengenai reaksi kimia dan tata nama kimia",
      requirements: ["Siswa SMA kelas X-XII", "Individu atau tim max 3 orang"],
      roundFormat: ["Penyisihan tertulis 90 menit", "Semifinal eksperimen 120 menit", "Final analisis"],
      prizePool: "₹150 Juta",
    },
    {
      name: "Biologi",
      icon: "🧬",
      description: "Mengetahui lebih dalam tentang organisme dan ekosistem",
      requirements: ["Siswa SMA kelas X-XII", "Individu atau tim max 3 orang"],
      roundFormat: ["Penyisihan tertulis 90 menit", "Semifinal identifikasi 120 menit", "Final presentasi"],
      prizePool: "₹150 Juta",
    },
    {
      name: "Astronomi",
      icon: "🔭",
      description: "Eksplorasi dan pemahaman tentang alam semesta",
      requirements: ["Siswa SMA kelas X-XII", "Individu atau tim max 3 orang"],
      roundFormat: ["Penyisihan observasi", "Semifinal kalkulasi", "Final presentasi"],
      prizePool: "₹50 Juta",
    },
    {
      name: "Sains Data",
      icon: "📊",
      description: "Analisis data dan pengambilan keputusan berbasis data",
      requirements: ["Siswa SMA kelas X-XII", "Tim 2-4 orang"],
      roundFormat: ["Penyisihan case study", "Final presentasi solusi"],
      prizePool: "₹50 Juta",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="min-h-[50vh] flex items-center justify-center bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28Lava%20Mountain%29-F9RWXoKlEPy4cw99CA5QDpt2C9zdeP.jpeg')",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-heading">
              Kategori Lomba UISO 2026
            </h1>
            <p className="text-xl text-white/90">
              Pilih kategori yang sesuai dengan minat dan keahlian Anda
            </p>
          </div>
        </section>

        {/* Competitions List */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="space-y-8">
              {competitions.map((comp, idx) => (
                <div key={idx} className="bg-neutral-50 border border-neutral-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6 md:p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <span className="text-5xl">{comp.icon}</span>
                      <div className="flex-1">
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                          {comp.name}
                        </h2>
                        <p className="text-neutral-600 text-lg">{comp.description}</p>
                      </div>
                      <div className="bg-fire text-white px-4 py-2 rounded-lg font-semibold whitespace-nowrap">
                        {comp.prizePool}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-bold text-foreground mb-3">Persyaratan</h3>
                        <ul className="space-y-2 text-neutral-700">
                          {comp.requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-fire mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-bold text-foreground mb-3">Format Perlombaan</h3>
                        <ul className="space-y-2 text-neutral-700">
                          {comp.roundFormat.map((round, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-water mt-1">•</span>
                              <span>{round}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <a
                href="/"
                className="inline-block px-8 py-3 bg-fire text-white rounded-lg font-semibold hover:bg-fire-dark transition-colors"
              >
                Kembali ke Beranda
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
