export function CompetitionsOverview() {
  const competitions = [
    {
      name: "Biologi",
      description: "Menguji pemahaman tentang makhluk hidup dan ekosistem",
      icon: "🧬",
      color: "from-green-400 to-green-600",
    },
    {
      name: "Kimia",
      description: "Mengeksplorasi reaksi kimia dan sifat-sifat unsur",
      icon: "🧪",
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "Fisika",
      description: "Memahami hukum-hukum alam dan gerak benda",
      icon: "⚛️",
      color: "from-purple-400 to-purple-600",
    },
    {
      name: "Astronomi",
      description: "Menjelajahi keajaiban alam semesta dan bintang",
      icon: "🌟",
      color: "from-yellow-400 to-yellow-600",
    },
    {
      name: "Informatika",
      description: "Mengembangkan logika pemrograman dan algoritma",
      icon: "💻",
      color: "from-orange-400 to-orange-600",
    },
    {
      name: "Olympiad Sains",
      description: "Kompetisi khusus dengan soal-soal level internasional",
      icon: "🏆",
      color: "from-red-400 to-red-600",
    },
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-purple-dark">Kompetisi Kami</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-base sm:text-lg">
          UISO 2026 menawarkan berbagai cabang kompetisi untuk mengakomodasi minat dan keahlian berbeda
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {competitions.map((comp) => (
            <div key={comp.name} className="group cursor-pointer">
              <div className={`bg-gradient-to-br ${comp.color} p-1 rounded-xl transition-transform duration-300 group-hover:scale-105`}>
                <div className="bg-white rounded-lg p-6 sm:p-8 h-full">
                  <div className="text-5xl sm:text-6xl mb-4">{comp.icon}</div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">{comp.name}</h3>
                  <p className="text-gray-600 text-sm sm:text-base">{comp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
