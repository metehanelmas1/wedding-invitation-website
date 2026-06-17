import { config } from "@/lib/config"
import { SectionHeading } from "./section-heading"
import { MapPin, Route, Map } from "lucide-react"

export function Location() {
  return (
    <section id="konum" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="ULAŞIM REHBERİ" title="ULAŞIM & HARİTA BİLGİSİ" />

        <div className="mt-12 overflow-hidden rounded-3xl border border-primary/20 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <h3 className="font-serif text-2xl font-bold text-foreground">
                {config.location.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
                {config.location.description}
              </p>
              <a
                href={config.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-6 py-3 font-semibold tracking-wider text-primary transition-colors hover:bg-primary/20"
              >
                <MapPin className="size-5" />
                GOOGLE MAPS&apos;TE AÇ
              </a>
            </div>
            <div className="flex size-40 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-background/60">
              <Map className="size-16 text-primary/70" aria-hidden="true" />
            </div>
          </div>

          <span className="my-7 block h-px w-full bg-primary/15" />

          <p className="flex items-center gap-2 font-semibold text-foreground">
            <Route className="size-5 text-primary" />
            Alternatif Ulaşım Rotaları :
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {config.location.routes.map((route, i) => (
              <li
                key={route.label}
                className="flex items-center gap-3 rounded-xl border border-primary/15 bg-background/40 px-4 py-3"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="text-foreground">
                  <span className="font-semibold">{route.label}:</span> {route.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
