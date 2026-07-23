"use client"

import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function CountdownTentang() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    // Event date: August 15, 2026 (estimated)
    const eventDate = new Date("2026-08-15").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = eventDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const CountdownBox = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 md:w-20 md:h-20 bg-fire rounded-lg flex items-center justify-center mb-2">
        <span className="text-2xl md:text-3xl font-bold text-white font-heading">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-sm md:text-base font-medium text-foreground">{label}</span>
    </div>
  )

  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-blue-50 to-orange-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 font-heading">
          Hitung Mundur Menuju UISO 2026
        </h2>

        {/* Desktop: Horizontal */}
        <div className="hidden sm:flex justify-center gap-4 md:gap-8">
          <CountdownBox label="Hari" value={timeLeft.days} />
          <div className="flex items-center px-2">
            <span className="text-3xl md:text-4xl font-bold text-fire">:</span>
          </div>
          <CountdownBox label="Jam" value={timeLeft.hours} />
          <div className="flex items-center px-2">
            <span className="text-3xl md:text-4xl font-bold text-fire">:</span>
          </div>
          <CountdownBox label="Menit" value={timeLeft.minutes} />
          <div className="flex items-center px-2">
            <span className="text-3xl md:text-4xl font-bold text-fire">:</span>
          </div>
          <CountdownBox label="Detik" value={timeLeft.seconds} />
        </div>

        {/* Mobile: Vertical Stack */}
        <div className="sm:hidden flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <CountdownBox label="Hari" value={timeLeft.days} />
            <CountdownBox label="Jam" value={timeLeft.hours} />
          </div>
          <div className="flex gap-4">
            <CountdownBox label="Menit" value={timeLeft.minutes} />
            <CountdownBox label="Detik" value={timeLeft.seconds} />
          </div>
        </div>
      </div>
    </section>
  )
}
