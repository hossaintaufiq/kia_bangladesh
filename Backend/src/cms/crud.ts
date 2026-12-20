import { Router } from "express";
import type { z } from "zod";
import { HttpError } from "../lib/errors.js";
import { idParam, parse } from "../lib/validate.js";

/** The four calls every simple list needs. `table` is a Prisma model. */
type Table = {
  findMany(args: { orderBy: object[] }): Promise<unknown[]>;
  create(args: { data: never }): Promise<unknown>;
  update(args: { where: { id: number }; data: never }): Promise<unknown>;
  delete(args: { where: { id: number } }): Promise<unknown>;
  count(): Promise<number>;
};

/** `keepOne` stops the last entry being deleted, for lists a page cannot do without. */
export function crud(table: Table, schema: z.ZodObject, { keepOne = false } = {}) {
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
    if (keepOne && (await table.count()) <= 1) throw new HttpError(400, "Keep at least one.");
    await table.delete({ where: { id } });
    res.json({ ok: true });
  });

  return router;
}
