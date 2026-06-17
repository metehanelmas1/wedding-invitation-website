"use server"

import { db } from "@/lib/db"
import { guestbookMessages } from "@/lib/schema"
import { desc } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

const VALID_ATTENDANCE = new Set(["attending", "maybe", "not_attending"])
const RATE_LIMIT = new Map<string, number>() // ip → son gönderim zamanı (ms)
const RATE_LIMIT_MS = 60_000 // 60 saniyede bir gönderim

export async function getMessages() {
  try {
    return await db.select().from(guestbookMessages).orderBy(desc(guestbookMessages.createdAt))
  } catch (error) {
    console.error("getMessages error:", error)
    return []
  }
}

export async function addMessage(formData: FormData) {
  // Rate limiting
  const headersList = await headers()
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "unknown"

  const lastSent = RATE_LIMIT.get(ip)
  if (lastSent && Date.now() - lastSent < RATE_LIMIT_MS) {
    return { success: false, error: "Çok sık mesaj gönderiyorsunuz. Lütfen biraz bekleyin." }
  }

  // Girdi doğrulama
  const name = String(formData.get("name") ?? "").trim().slice(0, 100)
  const rawAttendance = String(formData.get("attendance") ?? "attending").trim()
  const attendance = VALID_ATTENDANCE.has(rawAttendance) ? rawAttendance : "attending"
  const message = String(formData.get("message") ?? "").trim().slice(0, 1000)

  if (!name || !message) {
    return { success: false, error: "Lütfen adınızı ve mesajınızı giriniz." }
  }

  try {
    await db.insert(guestbookMessages).values({ name, attendance, message })
    RATE_LIMIT.set(ip, Date.now())
    revalidatePath("/")
    return { success: true }
  } catch (error) {
    console.error("addMessage error:", error)
    return { success: false, error: "Mesaj gönderilemedi, lütfen tekrar deneyin." }
  }
}
