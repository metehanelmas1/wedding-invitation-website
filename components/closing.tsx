import { config } from "@/lib/config"

export function Closing() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl rounded-3xl border border-primary/15 bg-card/40 px-6 py-14 text-center backdrop-blur-sm sm:px-12">
        <p className="mx-auto max-w-xl leading-relaxed text-muted-foreground text-pretty">
          {config.closing.text}
        </p>
        <p className="mt-8 font-script text-3xl text-primary">{config.closing.signature}</p>
        <span className="mx-auto my-6 block h-px w-16 bg-primary/40" />
        <p className="text-xs font-semibold tracking-[0.3em] text-muted-foreground">
          GELİN &amp; DAMAT :
        </p>
        <h3 className="mt-3 font-serif text-3xl font-bold tracking-wide text-foreground sm:text-4xl">
          {config.closing.couple}
        </h3>
      </div>
    </section>
  )
}
