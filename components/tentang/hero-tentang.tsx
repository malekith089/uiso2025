export default function HeroTentang() {
  return (
    <section
      className="min-h-[60vh] md:min-h-[70vh] flex items-center justify-center bg-cover bg-center relative overflow-hidden"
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
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-heading">
          Tentang UISO 2026
        </h1>
        <p className="text-lg md:text-xl text-secondary font-medium max-w-2xl mx-auto">
          Mengenal lebih dalam tentang UI Science Olympiad, sebuah kompetisi sains terbesar di Indonesia
        </p>
      </div>
    </section>
  )
}
