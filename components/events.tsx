"use client"

import { config } from "@/lib/config"
import { SectionHeading } from "./section-heading"
import { Calendar, Clock, MapPin, Sparkles, Wine, CalendarPlus } from "lucide-react"

function EventCard({ event }: { event: (typeof config.events)[number] }) {
  return (
    <div className="relative flex-1 overflow-hidden rounded-3xl border border-primary/20 bg-card/50 px-6 py-8 backdrop-blur-sm">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
        {event.icon === "wedding" ? <Wine className="size-6" /> : <Sparkles className="size-6" />}
      </div>
      <h3 className="mt-5 text-center font-serif text-2xl font-bold tracking-wide text-foreground">
        {event.title}
      </h3>
      <div className="mt-5 flex flex-col items-center gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <Calendar className="size-4 text-primary" />
          <span className="font-semibold text-foreground">{event.date}</span>
        </span>
        <span className="flex items-center gap-2">
          <Clock className="size-4 text-primary" />
          {event.time}
        </span>
      </div>
      <div className="mt-5 rounded-2xl border border-primary/15 bg-background/40 px-5 py-4 text-center">
        <p className="flex items-center justify-center gap-1.5 text-xs font-semibold tracking-wider text-primary">
          <MapPin className="size-3.5" />
          ETKİNLİK MEKANI:
        </p>
        <p className="mt-2 font-semibold text-foreground">{event.venue}</p>
        {event.address.map((line) => (
          <p key={line} className="text-sm text-muted-foreground">
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

function buildCalendarLink() {
  const wedding = config.events[config.events.length - 1]
  const start = new Date(config.weddingDate)
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000)
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  const text = encodeURIComponent(`${config.bride.name} & ${config.groom.name} Düğünü`)
  const details = encodeURIComponent(`${wedding.venue}`)
  const locationParam = encodeURIComponent(`${wedding.venue}, ${wedding.address.join(", ")}`)
  return `https://www.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${fmt(start)}/${fmt(end)}&details=${details}&location=${locationParam}`
}

export function Events() {
  return (
    <section id="tarih" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="DÜĞÜN PROGRAMI" title="TARİH & YER" />
        <div className="mt-12 flex flex-col gap-6 sm:flex-row">
          {config.events.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href={buildCalendarLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-gold-shine px-7 py-3 font-semibold tracking-wider text-[oklch(0.2_0.03_250)] shadow-lg transition-transform hover:scale-[1.03] active:scale-95"
          >
            <CalendarPlus className="size-5" />
            TARİHİ TAKVİME KAYDET
          </a>
        </div>
      </div>
    </section>
  )
}
