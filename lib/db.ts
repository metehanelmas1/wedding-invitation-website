import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,           // maksimum bağlantı sayısı
  idleTimeoutMillis: 30_000,  // 30s boşta kalan bağlantıları kapat
  connectionTimeoutMillis: 5_000, // 5s içinde bağlanamazsa hata ver
})

export const db = drizzle(pool, { schema })
