import { Router } from "express";
import type { z } from "zod";
import { idParam, parse } from "../lib/validate.js";

/** The four calls every simple list needs. `table` is a Prisma model. */
type Table = {
  findMany(args: { orderBy: object[] }): Promise<unknown[]>;
  create(args: { data: never }): Promise<unknown>;
  update(args: { where: { id: number }; data: never }): Promise<unknown>;
  delete(args: { where: { id: number } }): Promise<unknown>;
};

export function crud(table: Table, schema: z.ZodObject) {
  const router = Router();

  router.get("/", async (_req, res) => {
    res.json({ items: await table.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }) });
  });
  router.post("/", async (req, res) => {
    res.status(201).json({ item: await table.create({ data: parse(schema, req.body) as never }) });
  });
  router.patch("/:id", async (req, res) => {
    const { id } = parse(idParam, req.params);
    res.json({ item: await table.update({ where: { id }, data: parse(schema.partial(), req.body) as never }) });
  });
  router.delete("/:id", async (req, res) => {
    const { id } = parse(idParam, req.params);
    await table.delete({ where: { id } });
    res.json({ ok: true });
  });

  return router;
}
