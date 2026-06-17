"use client"

import { useEffect, useState } from "react"
import { config } from "@/lib/config"

function getTimeLeft(target: number) {
  const diff = Math.max(0, target - Date.now())
  return {
    gun: Math.floor(diff / (1000 * 60 * 60 * 24)),
    saat: Math.floor((diff / (1000 * 60 * 60)) % 24),
    dakika: Math.floor((diff / (1000 * 60)) % 60),
    saniye: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const target = new Date(config.weddingDate).getTime()
  const [time, setTime] = useState({ gun: 0, saat: 0, dakika: 0, saniye: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTime(getTimeLeft(target))
    const interval = setInterval(() => setTime(getTimeLeft(target)), 1000)
    return () => clearInterval(interval)
  }, [target])

  const items = [
    { label: "GÜN", value: time.gun },
    { label: "SAAT", value: time.saat },
    { label: "DAKİKA", value: time.dakika },
    { label: "SANİYE", value: time.saniye },
  ]

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-primary">
          MUTLULUĞA GERİ SAYIM
        </p>
        <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-5">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-primary/20 bg-card/50 py-5 backdrop-blur-sm sm:py-8"
            >
              <span className="font-serif text-3xl font-bold text-gradient-gold sm:text-5xl tabular-nums">
                {mounted ? String(item.value).padStart(2, "0") : "--"}
              </span>
              <span className="mt-2 text-[10px] font-medium tracking-widest text-muted-foreground sm:text-xs">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-12 max-w-xl text-center">
          <p className="font-serif text-lg italic leading-relaxed text-muted-foreground text-pretty sm:text-xl">
            {config.verse.text}
          </p>
          <footer className="mt-4 text-sm font-bold italic tracking-wider text-primary">
            {config.verse.source}
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
