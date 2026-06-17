export function SectionHeading({
  eyebrow,
  title,
  icon,
}: {
  eyebrow: string
  title: string
  icon?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <span className="text-xs font-semibold tracking-[0.3em] sm:text-sm">{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-serif text-3xl font-bold tracking-wide text-gradient-gold sm:text-4xl md:text-5xl text-balance">
        {title}
      </h2>
      <span className="mt-4 block h-px w-20 bg-gradient-to-r from-transparent via-primary to-transparent" />
    </div>
  )
}
