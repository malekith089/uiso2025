export function PrizePool() {
  const prizeCategories = [
    {
      title: "Total Hadiah",
      amount: "2 Miliar Rupiah",
      description: "Untuk semua pemenang dan peserta",
      icon: "💰",
      bgColor: "from-yellow to-orange",
    },
    {
      title: "Per Cabang",
      amount: "50 - 200 Juta",
      description: "Distribusi hadiah untuk setiap cabang lomba",
      icon: "🥇",
      bgColor: "from-orange to-red",
    },
    {
      title: "Beasiswa",
      amount: "500 Juta",
      description: "Kesempatan beasiswa untuk peserta berprestasi",
      icon: "🎓",
      bgColor: "from-purple to-blue-dark",
    },
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-dark/10 to-blue-light/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-purple-dark">Total Hadiah</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {prizeCategories.map((category, idx) => (
            <div key={idx} className={`bg-gradient-to-br ${category.bgColor} p-1 rounded-2xl`}>
              <div className="bg-white rounded-xl p-8 sm:p-10 text-center h-full">
                <div className="text-6xl sm:text-7xl mb-6">{category.icon}</div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">{category.title}</h3>
                <p className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange to-red bg-clip-text text-transparent mb-4">
                  {category.amount}
                </p>
                <p className="text-gray-600 text-sm sm:text-base">{category.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 sm:p-12">
          <h3 className="text-2xl font-bold text-purple-dark mb-6">Struktur Hadiah per Cabang</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { rank: "🥇 Juara 1", prize: "20 Juta" },
              { rank: "🥈 Juara 2", prize: "15 Juta" },
              { rank: "🥉 Juara 3", prize: "10 Juta" },
            ].map((item) => (
              <div key={item.rank} className="text-center p-6 bg-gradient-to-br from-orange/10 to-red/10 rounded-xl">
                <p className="text-2xl font-bold text-gray-800 mb-2">{item.rank}</p>
                <p className="text-xl font-bold text-orange">{item.prize}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
