export default function VisionMission() {
  return (
    <section
      className="py-16 md:py-24 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28Waterfall%29-Z13JfUe6RQs5nbHcdPZWsMG43UPWaG.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/95"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-fire rounded-lg flex items-center justify-center">
                <span className="text-2xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-foreground">Visi</h3>
            </div>
            <p className="text-neutral-700 leading-relaxed text-lg">
              Menjadi ajang kompetisi sains terdepan di Asia Tenggara yang membentuk generasi ilmuwan dan inovator masa depan dengan karakter integritas dan kemampuan kolaborasi global.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-water rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold font-heading text-foreground">Misi</h3>
            </div>
            <div className="text-neutral-700 leading-relaxed text-lg space-y-3">
              <p>• Mengembangkan minat dan bakat siswa dalam bidang sains</p>
              <p>• Menciptakan platform untuk berbagi pengetahuan dan pengalaman</p>
              <p>• Membangun jaringan komunitas sains yang kuat dan berkelanjutan</p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12 font-heading text-foreground">
            Nilai-Nilai Inti UISO
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Keunggulan", desc: "Mengejar standar tertinggi dalam sains" },
              { title: "Integritas", desc: "Kejujuran dan etika dalam setiap aspek" },
              { title: "Inovasi", desc: "Mendorong kreativitas dan pemikiran baru" },
              { title: "Inklusi", desc: "Membuka peluang bagi semua berbakat" },
            ].map((value, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 shadow text-center">
                <h4 className="text-lg font-bold text-fire mb-2">{value.title}</h4>
                <p className="text-neutral-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
