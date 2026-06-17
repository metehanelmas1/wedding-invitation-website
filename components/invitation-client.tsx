"use client"

import { useState } from "react"
import type { GuestbookMessage } from "@/lib/schema"
import { Hero } from "./hero"
import { About } from "./about"
import { Countdown } from "./countdown"
import { Events } from "./events"
import { Location } from "./location"
import { Gifts } from "./gifts"
import { Guestbook } from "./guestbook"
import { Closing } from "./closing"
import { FloatingNav } from "./floating-nav"

export function InvitationClient({ messages }: { messages: GuestbookMessage[] }) {
  const [opened, setOpened] = useState(false)

  return (
    <main className="relative overflow-x-hidden pb-28">
      <Hero onOpen={() => setOpened(true)} />

      {opened && (
        <>
          <About />
          <Countdown />
          <Events />
          <Location />
          <Gifts />
          <Guestbook initialMessages={messages} />
          <Closing />
        </>
      )}

      <FloatingNav visible={opened} />
    </main>
  )
}
