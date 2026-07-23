"use client"

import { useState, useEffect } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const phases = [
  {
    name: "Pendaftaran",
    date: new Date("2026-03-01").getTime(),
    color: "from-orange to-red",
  },
  {
    name: "Ujian Tertulis",
    date: new Date("2026-05-15").getTime(),
    color: "from-blue-dark to-blue-light",
  },
  {
    name: "Final National",
    date: new Date("2026-06-20").getTime(),
    color: "from-teal to-blue-light",
  },
]

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<Record<string, TimeLeft>>({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const calculateTime = () => {
      const newTimeLeft: Record<string, TimeLeft> = {}

      phases.forEach((phase) => {
        const difference = phase.date - Date.now()

        if (difference > 0) {
          newTimeLeft[phase.name] = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          }
        } else {
          newTimeLeft[phase.name] = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
          }
        }
      })

      setTimeLeft(newTimeLeft)
    }

    calculateTime()
    const timer = setInterval(calculateTime, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!mounted) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {phases.map((phase) => {
        const time = timeLeft[phase.name] || { days: 0, hours: 0, minutes: 0, seconds: 0 }

        return (
          <div key={phase.name} className={`bg-gradient-to-br ${phase.color} p-1 rounded-2xl`}>
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-6 text-center">{phase.name}</h3>

              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {[
                  { label: "Hari", value: time.days },
                  { label: "Jam", value: time.hours },
                  { label: "Menit", value: time.minutes },
                  { label: "Detik", value: time.seconds },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className={`bg-gradient-to-br ${phase.color} text-white rounded-lg p-3 sm:p-4 font-bold text-xl sm:text-2xl mb-2`}>
                      {String(item.value).padStart(2, "0")}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
