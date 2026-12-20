import { Router } from "express";
import { z } from "zod";
import { hashPassword } from "../auth/password.js";
import { db } from "../db/client.js";
import { Role } from "../generated/prisma/enums.js";
import { idParam, parse } from "../lib/validate.js";

const create = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email().max(160)),
  password: z.string().min(8).max(200),
  role: z.enum(Role),
});
const update = z.object({ role: z.enum(Role), active: z.boolean(), name: z.string().trim().min(2).max(120) }).partial();

// The password hash never leaves the server.
const omit = { passwordHash: true } as const;

export const users = Router();

users.get("/", async (_req, res) => {
  res.json({ users: await db.user.findMany({ omit, orderBy: { createdAt: "asc" } }) });
});

users.post("/", async (req, res) => {
  const { password, ...data } = parse(create, req.body);
  const user = await db.user.create({ data: { ...data, passwordHash: await hashPassword(password) }, omit });
  res.status(201).json({ user });
});

users.patch("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  res.json({ user: await db.user.update({ where: { id }, data: parse(update, req.body), omit }) });
});

users.delete("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  await db.user.delete({ where: { id } });
  res.json({ ok: true });
});
