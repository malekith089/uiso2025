import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function RangkaianAcaraPage() {
  const timeline = [
    { date: "15 Januari 2026", event: "Pendaftaran Dibuka", status: "upcoming" },
    { date: "28 Februari 2026", event: "Pendaftaran Ditutup", status: "upcoming" },
    { date: "14 Maret 2026", event: "Pengumuman Finalis Penyisihan", status: "upcoming" },
    { date: "04 April 2026", event: "Pelaksanaan Semifinal Online", status: "upcoming" },
    { date: "18 April 2026", event: "Pengumuman Finalis", status: "upcoming" },
    { date: "15-16 Mei 2026", event: "Technical Meeting & Grand Final", status: "upcoming" },
    { date: "16 Mei 2026", event: "Upacara Penutupan & Pengumuman Pemenang", status: "upcoming" },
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
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28Waterfall%29-Z13JfUe6RQs5nbHcdPZWsMG43UPWaG.jpeg')",
          }}
        >
          <div className="absolute inset-0 bg-white/40"></div>
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-heading">
              Rangkaian Acara UISO 2026
            </h1>
            <p className="text-xl text-neutral-700">Jadwal lengkap pelaksanaan UISO 2026</p>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            {/* Mobile Timeline */}
            <div className="md:hidden">
              <div className="space-y-6 relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 bottom-0 w-1 bg-fire"></div>

                {timeline.map((item, idx) => (
                  <div key={idx} className="pl-16 relative">
                    {/* Dot */}
                    <div className="absolute left-0 top-2 w-8 h-8 bg-fire rounded-full border-4 border-white flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>

                    {/* Content */}
                    <div className="bg-neutral-50 rounded-lg p-4">
                      <p className="font-bold text-fire text-sm mb-1">{item.date}</p>
                      <p className="text-foreground font-semibold">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Timeline - Alternating */}
            <div className="hidden md:block">
              <div className="space-y-8 relative">
                {/* Center Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-fire to-water"></div>

                {timeline.map((item, idx) => (
                  <div key={idx} className={`flex ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                    {/* Left/Right Content */}
                    <div className="w-1/2 px-8">
                      {idx % 2 === 0 ? (
                        <div className="bg-fire/10 border-2 border-fire rounded-lg p-6 text-right">
                          <p className="text-fire font-bold mb-2">{item.date}</p>
                          <p className="text-foreground font-semibold text-lg">{item.event}</p>
                        </div>
                      ) : (
                        <div className="bg-water/10 border-2 border-water rounded-lg p-6">
                          <p className="text-water font-bold mb-2">{item.date}</p>
                          <p className="text-foreground font-semibold text-lg">{item.event}</p>
                        </div>
                      )}
                    </div>

                    {/* Center Dot */}
                    <div className="w-auto flex justify-center">
                      <div className="w-6 h-6 bg-white rounded-full border-4 border-fire relative z-10"></div>
                    </div>

                    {/* Empty Space */}
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <p className="text-neutral-600 mb-6 text-lg">
                Jangan lewatkan deadline pendaftaran! Daftarkan timmu sekarang.
              </p>
              <a
                href="/"
                className="inline-block px-8 py-3 bg-fire text-white rounded-lg font-semibold hover:bg-fire-dark transition-colors"
              >
                Daftar Sekarang
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
