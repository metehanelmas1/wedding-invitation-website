import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const guestbookMessages = pgTable("guestbook_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  attendance: text("attendance").notNull().default("attending"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export type GuestbookMessage = typeof guestbookMessages.$inferSelect
