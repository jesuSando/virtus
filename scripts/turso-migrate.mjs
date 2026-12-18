import { createClient } from "@libsql/client";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
if (!url || !authToken) throw new Error("Faltan TURSO_DATABASE_URL / TURSO_AUTH_TOKEN");

const client = createClient({ url, authToken });

await client.execute(
    `CREATE TABLE IF NOT EXISTS _virtus_migrations (
     name TEXT PRIMARY KEY,
     applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
   )`,
);

const applied = new Set(
    (await client.execute("SELECT name FROM _virtus_migrations")).rows.map((r) => String(r.name)),
);

const dir = "prisma/migrations";
const names = readdirSync(dir)
    .filter((n) => statSync(join(dir, n)).isDirectory())
    .sort();

let count = 0;
for (const name of names) {
    if (applied.has(name)) continue;
    console.log("Aplicando", name);
    await client.executeMultiple(readFileSync(join(dir, name, "migration.sql"), "utf8"));
    await client.execute({ sql: "INSERT INTO _virtus_migrations (name) VALUES (?)", args: [name] });
    count++;
}

console.log(count ? `Listo: ${count} migración(es) aplicada(s)` : "Nada que aplicar");
client.close();