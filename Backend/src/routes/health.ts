import { Router } from "express";

export const health = Router();

health.get("/", (_req, res) => {
  res.json({ ok: true, uptime: Math.round(process.uptime()) });
});
