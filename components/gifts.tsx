"use client"

import { useState } from "react"
import { config } from "@/lib/config"
import { SectionHeading } from "./section-heading"
import { Gift, Heart, HandHeart, Check, Copy } from "lucide-react"

function AccountCard({ account }: { account: (typeof config.gifts.accounts)[number] }) {
  const [copied, setCopied] = useState(false)

  async function copyIban() {
    try {
      await navigator.clipboard.writeText(account.iban.replace(/\s/g, ""))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // kopyalama başarısız olursa sessizce geç
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-primary/15 bg-background/50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <span className="inline-block rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-bold tracking-widest text-primary">
          {account.label}
        </span>
        <p className="mt-2 font-mono text-lg font-bold tracking-wide text-foreground">
          {account.iban}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Hesap Sahibi: <span className="font-semibold text-foreground">{account.owner}</span>
        </p>
      </div>
      <button
        onClick={copyIban}
        className="flex items-center justify-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/15"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        {copied ? "Kopyalandı" : "IBAN'ı Kopyala"}
      </button>
    </div>
  )
}

export function Gifts() {
  return (
    <section id="hediye" className="scroll-mt-20 px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="ZARİF BİR DÜŞÜNCE"
          title="HEDİYE & TAKI"
          icon={<Gift className="size-5" />}
        />

        <div className="mt-12 rounded-3xl border border-primary/20 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
          <p className="text-center leading-relaxed text-muted-foreground text-pretty">
            {config.gifts.description}
          </p>
          <div className="mt-6 flex flex-col gap-4">
            {config.gifts.accounts.map((account) => (
              <AccountCard key={account.owner} account={account} />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-primary/15 bg-card/40 p-6 backdrop-blur-sm">
          {config.gifts.notes.map((note, i) => (
            <div key={note.title} className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                {i === 0 ? <Heart className="size-5" /> : <HandHeart className="size-5" />}
              </span>
              <div>
                <p className="font-semibold text-foreground">{note.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{note.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
