import { Router } from "express";
import { db } from "../db/client.js";

export const health = Router();

health.get("/", async (_req, res) => {
  const database = await db.$queryRaw`SELECT 1`.then(
    () => true,
    () => false,
  );
  res.status(database ? 200 : 503).json({ ok: database, database, uptime: Math.round(process.uptime()) });
});
