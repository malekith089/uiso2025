export function VisionMission() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-dark/5 to-blue-light/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-purple-dark">Visi & Misi</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Vision */}
          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 border-l-4 border-orange">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange to-red rounded-full flex items-center justify-center text-white text-2xl font-bold">
                V
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-purple-dark">Visi</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
              Menjadi platform kompetisi sains nasional yang mendorong inovasi, kreativitas, dan kolaborasi antar
              generasi pelajar Indonesia dalam menghadapi tantangan global di era modern.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 border-l-4 border-blue-dark">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-dark to-blue-light rounded-full flex items-center justify-center text-white text-2xl font-bold">
                M
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-purple-dark">Misi</h3>
            </div>
            <ul className="text-gray-700 space-y-3 text-base sm:text-lg">
              <li className="flex gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Mengembangkan potensi dan bakat siswa dalam bidang sains</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Membangun semangat kompetisi yang sehat dan mendidik</span>
              </li>
              <li className="flex gap-3">
                <span className="text-orange font-bold">•</span>
                <span>Membuka peluang networking dan kolaborasi akademik</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
