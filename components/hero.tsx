"use client"

import { useState } from "react"
import { config } from "@/lib/config"
import { Mail, ChevronDown } from "lucide-react"

export function Hero({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false)

  function handleOpen() {
    setOpening(true)
    setTimeout(() => {
      onOpen()
      document.getElementById("biz")?.scrollIntoView({ behavior: "smooth" })
    }, 500)
  }

  return (
    <section className="dotted-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      {/* köşe süslemeleri */}
      <div className="pointer-events-none absolute left-0 top-0 size-32 border-l-2 border-t-2 border-primary/40 sm:size-44" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-32 border-b-2 border-r-2 border-primary/40 sm:size-44" />
      <div className="pointer-events-none absolute right-8 top-8 size-40 rounded-full bg-primary/5 blur-2xl" />

      <p className="mb-8 text-sm font-semibold tracking-[0.35em] text-primary">
        {config.hero.eyebrow}
      </p>

      <div className="relative w-full max-w-md rounded-3xl border border-primary/30 bg-card/60 px-6 py-12 text-center shadow-2xl backdrop-blur-sm sm:px-12">
        <p className="text-xs font-medium tracking-[0.3em] text-muted-foreground">
          {config.hero.subtitle}
        </p>
        <h1 className="mt-6 font-serif text-6xl font-bold leading-none text-gradient-gold sm:text-7xl">
          {config.bride.name}
        </h1>
        <span className="my-2 block font-script text-5xl text-primary sm:text-6xl">&amp;</span>
        <h1 className="font-serif text-6xl font-bold leading-none text-gradient-gold sm:text-7xl">
          {config.groom.name}
        </h1>
        <div className="mt-8 inline-block rounded-full border border-primary/40 bg-primary/10 px-5 py-2">
          <span className="text-sm font-semibold tracking-wider text-primary">
            TARİH {config.weddingDateLabel}
          </span>
        </div>
      </div>

      <div className="mt-6 w-full max-w-md rounded-2xl border border-primary/20 bg-card/40 px-6 py-6 text-center backdrop-blur-sm">
        <p className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
          Sayın / Değerli Konuğumuz:
        </p>
        <span className="mx-auto mt-2 block h-px w-12 bg-primary/50" />
      </div>

      <button
        onClick={handleOpen}
        disabled={opening}
        className="group mt-6 flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-gold-shine px-6 py-4 font-semibold tracking-wider text-[oklch(0.2_0.03_250)] shadow-lg transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-70"
      >
        <Mail className="size-5" />
        <span>{opening ? "AÇILIYOR..." : "DAVETİYEYİ AÇ"}</span>
      </button>

      <ChevronDown className="mt-10 size-6 animate-bounce text-primary/60" aria-hidden="true" />
    </section>
  )
}
