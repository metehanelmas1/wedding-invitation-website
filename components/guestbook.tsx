"use client"

import { useState, useRef, useTransition } from "react"
import { addMessage } from "@/app/actions/guestbook"
import type { GuestbookMessage } from "@/lib/schema"
import { SectionHeading } from "./section-heading"
import { MessageCircle, Heart, Send, Check } from "lucide-react"

const attendanceLabels: Record<string, string> = {
  attending: "Katılacağım",
  maybe: "Belki Katılırım",
  not_attending: "Katılamayacağım",
}

export function Guestbook({ initialMessages }: { initialMessages: GuestbookMessage[] }) {
  const [messages, setMessages] = useState(initialMessages)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [isPending, startTransition] = useTransition()
  const formRef = useRef<HTMLFormElement>(null)

  function handleSubmit(formData: FormData) {
    setError(null)
    startTransition(async () => {
      const result = await addMessage(formData)
      if (result.success) {
        // iyimser ekleme — yeni mesajı listenin başına ekle
        setMessages((prev) => [
          {
            id: Date.now(),
            name: String(formData.get("name") ?? ""),
            attendance: String(formData.get("attendance") ?? "attending"),
            message: String(formData.get("message") ?? ""),
            createdAt: new Date(),
          },
          ...prev,
        ])
        formRef.current?.reset()
        setDone(true)
        setTimeout(() => setDone(false), 3000)
      } else {
        setError(result.error ?? "Bir hata oluştu.")
      }
    })
  }

  return (
    <section id="mesajiniz" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="ANI DEFTERİ" title="TEBRİK & İYİ DİLEKLER" />

        <form
          ref={formRef}
          action={handleSubmit}
          className="mt-12 rounded-3xl border border-primary/20 bg-card/50 p-6 backdrop-blur-sm sm:p-8"
        >
          <div className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-semibold tracking-widest text-muted-foreground"
              >
                ADINIZ SOYADINIZ
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="Adınızı ve soyadınızı giriniz"
                className="w-full rounded-xl border border-primary/20 bg-background/60 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor="attendance"
                className="mb-2 block text-xs font-semibold tracking-widest text-muted-foreground"
              >
                KATILIM DURUMU (LCV)
              </label>
              <select
                id="attendance"
                name="attendance"
                defaultValue="attending"
                className="w-full rounded-xl border border-primary/20 bg-background/60 px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
              >
                <option value="attending">Katılacağım</option>
                <option value="maybe">Belki Katılırım</option>
                <option value="not_attending">Katılamayacağım</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold tracking-widest text-muted-foreground"
              >
                MESAJINIZ & İYİ DİLEKLERİNİZ
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="En güzel dileklerinizi yazın..."
                className="w-full resize-none rounded-xl border border-primary/20 bg-background/60 px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
              type="submit"
              disabled={isPending}
              className="flex items-center justify-center gap-2 rounded-xl bg-gold-shine px-6 py-4 font-semibold tracking-wider text-[oklch(0.2_0.03_250)] shadow-lg transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-70"
            >
              {done ? <Check className="size-5" /> : <Send className="size-5" />}
              {isPending ? "GÖNDERİLİYOR..." : done ? "GÖNDERİLDİ" : "ONAYLA VE MESAJI GÖNDER"}
            </button>
          </div>
        </form>

        <div className="mt-8">
          <p className="flex items-center gap-2 text-sm font-semibold tracking-wider text-primary">
            <MessageCircle className="size-4" />
            DİJİTAL ANI DEFTERİ ( {messages.length} )
          </p>

          <div className="mt-4 flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-2xl border border-primary/15 bg-card/40 px-5 py-4 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-2 font-semibold text-foreground">
                    <Heart className="size-4 text-primary" />
                    {msg.name}
                  </p>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary">
                    {attendanceLabels[msg.attendance] ?? msg.attendance}
                  </span>
                </div>
                <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
