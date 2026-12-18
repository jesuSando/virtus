import { createClient } from "@libsql/client";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

const {
    TURSO_DATABASE_URL: url,
    TURSO_AUTH_TOKEN: authToken,
    SEED_EMAIL,
    SEED_PASSWORD,
} = process.env;

if (!url || !authToken) throw new Error("Faltan TURSO_DATABASE_URL / TURSO_AUTH_TOKEN");
if (!SEED_EMAIL || !SEED_PASSWORD) throw new Error("Faltan SEED_EMAIL / SEED_PASSWORD");

const client = createClient({ url, authToken });
const hash = await bcrypt.hash(SEED_PASSWORD, 12);

// createdAt y weights usan los DEFAULT definidos en la tabla
await client.execute({
    sql: `INSERT INTO "User" (id, email, passwordHash) VALUES (?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET passwordHash = excluded.passwordHash`,
    args: [randomUUID(), SEED_EMAIL.toLowerCase(), hash],
});

console.log("Usuario listo:", SEED_EMAIL.toLowerCase());
client.close();