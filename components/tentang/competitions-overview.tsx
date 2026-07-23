export default function CompetitionsOverview() {
  const competitions = [
    { name: "Fisika", icon: "⚛️", color: "bg-blue-100", borderColor: "border-blue-400" },
    { name: "Kimia", icon: "🧪", color: "bg-purple-100", borderColor: "border-purple-400" },
    { name: "Biologi", icon: "🧬", color: "bg-green-100", borderColor: "border-green-400" },
    { name: "Astronomi", icon: "🔭", color: "bg-indigo-100", borderColor: "border-indigo-400" },
    { name: "Sains Data", icon: "📊", color: "bg-orange-100", borderColor: "border-orange-400" },
    { name: "Inovasi Teknologi", icon: "💡", color: "bg-yellow-100", borderColor: "border-yellow-400" },
    { name: "Olimpiade Sains Terpadu", icon: "🏆", color: "bg-red-100", borderColor: "border-red-400" },
  ]

  return (
    <section className="py-16 md:py-24 bg-neutral-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-heading">
          Kategori Kompetisi
        </h2>
        <p className="text-center text-neutral-600 mb-12 max-w-2xl mx-auto text-lg">
          UISO 2026 menghadirkan 7 kategori kompetisi yang menantang untuk menguji kemampuan dan kreativitas Anda
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {competitions.map((comp, idx) => (
            <div
              key={idx}
              className={`${comp.color} border-2 ${comp.borderColor} rounded-lg p-6 text-center hover:shadow-lg transition-shadow`}
            >
              <div className="text-5xl mb-3">{comp.icon}</div>
              <h3 className="text-lg font-bold text-foreground">{comp.name}</h3>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/lomba"
            className="inline-block px-8 py-3 bg-fire text-white rounded-lg font-semibold hover:bg-fire-dark transition-colors"
          >
            Pelajari Detail Kompetisi
          </a>
        </div>
      </div>
    </section>
  )
}
