import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
    const email = process.env.SEED_EMAIL?.toLowerCase();
    const password = process.env.SEED_PASSWORD;
    if (!email || !password) throw new Error("Faltan SEED_EMAIL / SEED_PASSWORD");

    const passwordHash = await bcrypt.hash(password, 12);
    await db.user.upsert({
        where: { email },
        update: { passwordHash },
        create: { email, passwordHash },
    });
    console.log("Usuario listo:", email);
}

main().finally(() => db.$disconnect());