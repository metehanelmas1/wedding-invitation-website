import { config } from "@/lib/config"
import { SectionHeading } from "./section-heading"

function PersonCard({
  initial,
  name,
  role,
  parentsLabel,
  parents,
}: {
  initial: string
  name: string
  role: string
  parentsLabel: string
  parents: string
}) {
  return (
    <div className="relative flex-1 overflow-hidden rounded-3xl border border-primary/20 bg-card/50 px-6 py-10 text-center backdrop-blur-sm">
      <div className="pointer-events-none absolute left-0 top-0 size-24 rounded-br-full bg-primary/10 blur-xl" />
      <div className="mx-auto flex size-28 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_25px_-5px_oklch(0.8_0.13_85/0.5)]">
        <span className="font-serif text-4xl font-bold text-gradient-gold">{initial}</span>
      </div>
      <h3 className="mt-6 font-serif text-4xl font-bold text-gradient-gold">{name}</h3>
      <p className="font-script text-3xl text-primary">({role})</p>
      <span className="mx-auto my-5 block h-px w-16 bg-primary/30" />
      <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">{parentsLabel}</p>
      <p className="mt-2 font-semibold text-foreground">{parents}</p>
    </div>
  )
}

export function About() {
  return (
    <section id="biz" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-primary">
          {config.about.eyebrow}
        </p>
        <h2 className="mt-4 text-center font-script text-4xl text-foreground sm:text-5xl text-balance">
          {config.about.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-muted-foreground text-pretty">
          {config.about.text}
        </p>

        <div className="mt-12 flex flex-col gap-6 sm:flex-row">
          <PersonCard
            initial={config.bride.initial}
            name={config.bride.name}
            role={config.bride.role}
            parentsLabel="KIZI :"
            parents={config.bride.parents}
          />
          <PersonCard
            initial={config.groom.initial}
            name={config.groom.name}
            role={config.groom.role}
            parentsLabel="OĞLU :"
            parents={config.groom.parents}
          />
        </div>
      </div>
    </section>
  )
}
