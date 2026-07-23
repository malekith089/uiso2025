export default function TotalPrize() {
  return (
    <section
      className="py-16 md:py-24 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28Lava%20Mountain%29-F9RWXoKlEPy4cw99CA5QDpt2C9zdeP.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-white">
          Total Hadiah
        </h2>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 md:p-12 max-w-2xl mx-auto border border-white/20">
          <div className="text-5xl md:text-7xl font-bold text-accent mb-4 font-heading">
            ₹500 Juta+
          </div>
          <p className="text-white text-xl mb-8">
            Hadiah total yang tersedia untuk para pemenang UISO 2026
          </p>

          {/* Prize Distribution */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-3xl font-bold text-yellow-300 mb-2">🥇</div>
              <p className="text-white font-semibold">Juara 1</p>
              <p className="text-yellow-200">₹150 Juta</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-3xl font-bold text-gray-300 mb-2">🥈</div>
              <p className="text-white font-semibold">Juara 2</p>
              <p className="text-gray-300">₹100 Juta</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="text-3xl font-bold text-orange-300 mb-2">🥉</div>
              <p className="text-white font-semibold">Juara 3</p>
              <p className="text-orange-200">₹75 Juta</p>
            </div>
          </div>

          <p className="text-white/80 text-sm mt-8">
            * Hadiah dibagikan untuk setiap kategori kompetisi
          </p>
        </div>
      </div>
    </section>
  )
}
