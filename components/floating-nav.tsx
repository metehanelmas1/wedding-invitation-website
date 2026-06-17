"use client"

import { useState, useEffect } from "react"
import { Heart, Calendar, MapPin, MessageCircle, Gift } from "lucide-react"

const items = [
  { id: "biz", label: "BİZ", icon: Heart },
  { id: "tarih", label: "TARİH", icon: Calendar },
  { id: "konum", label: "KONUM", icon: MapPin },
  { id: "mesajiniz", label: "MESAJINIZ", icon: MessageCircle },
  { id: "hediye", label: "HEDİYE", icon: Gift },
]

export function FloatingNav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState("biz")

  useEffect(() => {
    if (!visible) return
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [visible])

  if (!visible) return null

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="flex items-center gap-1 rounded-full border border-primary/25 bg-card/80 px-2 py-2 shadow-2xl backdrop-blur-md sm:gap-2 sm:px-3">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex flex-col items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors sm:px-4 ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={item.label}
            >
              <Icon className={`size-5 ${isActive ? "fill-primary/20" : ""}`} />
              <span className="text-[9px] font-semibold tracking-wider sm:text-[10px]">
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
