export default function AboutTentang() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Background%20Artwork%20%28%29-3GEmiRvBZ7zwzUbhZJG3YF2xnSBidU.jpeg"
              alt="UISO About"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-foreground">
              Apa itu UISO 2026?
            </h2>
            <p className="text-neutral-600 mb-4 leading-relaxed text-lg">
              UI Science Olympiad (UISO) adalah kompetisi sains tahunan yang diselenggarakan oleh Universitas Indonesia untuk mengembangkan minat dan bakat siswa SMA dalam bidang sains dan teknologi.
            </p>
            <p className="text-neutral-600 mb-4 leading-relaxed text-lg">
              Dengan tema "Unleash Your Science Potential", UISO 2026 menghadirkan berbagai kategori kompetisi yang menantang dan edukatif, meliputi Fisika, Kimia, Biologi, Astronomi, dan kategori baru tahun ini.
            </p>
            <p className="text-neutral-600 leading-relaxed text-lg">
              Kompetisi ini bukan hanya tentang memenangkan hadiah, tetapi juga tentang pengembangan diri, networking dengan sesama pelajar berbakat, dan mendapatkan pengalaman berharga dalam dunia sains.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              <div className="bg-fire/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-fire mb-1">500+</div>
                <div className="text-sm text-neutral-600">Peserta</div>
              </div>
              <div className="bg-water/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-water mb-1">7</div>
                <div className="text-sm text-neutral-600">Kategori</div>
              </div>
              <div className="bg-accent/10 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-accent mb-1">₹500M+</div>
                <div className="text-sm text-neutral-600">Total Hadiah</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
