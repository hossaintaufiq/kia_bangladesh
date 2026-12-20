import { Router } from "express";
import { z } from "zod";
import { db } from "../db/client.js";
import type { Prisma } from "../generated/prisma/client.js";
import { HttpError, notFound } from "../lib/errors.js";
import { idParam, parse } from "../lib/validate.js";
import { COLLECTIONS, LAYOUT_FIELDS } from "../schemas/collections.js";

type Data = Record<string, unknown>;

const find = (key: string) => {
  const list = Object.hasOwn(COLLECTIONS, key) ? COLLECTIONS[key]! : null;
  if (!list) throw notFound("List");
  return list;
};

const json = (data: Data) => data as Prisma.InputJsonValue;
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);

const stored = async (collection: string, id: number) => {
  const item = await db.contentItem.findFirst({ where: { id, collection } });
  if (!item) throw notFound();
  return item;
};

export const collections = Router();

collections.get("/", async (_req, res) => {
  const rows = await db.contentItem.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
  res.json({
    collections: Object.entries(COLLECTIONS).map(([key, { schema, ...meta }]) => ({
      key,
      ...meta,
      fields: Object.keys(schema.shape),
      items: rows.filter((r) => r.collection === key).map((r) => ({ id: r.id, data: r.data })),
    })),
  });
});

collections.post("/:key", async (req, res) => {
  const list = find(req.params.key);
  if (list.fixed) throw new HttpError(400, "Entries in this list cannot be added.");
  const last = await db.contentItem.findFirst({ where: { collection: req.params.key }, orderBy: { sortOrder: "desc" } });
  const inherited = Object.fromEntries(Object.entries((last?.data as Data) ?? {}).filter(([k]) => LAYOUT_FIELDS.includes(k)));
  const data = parse(list.schema, { ...inherited, ...parse(z.record(z.string(), z.unknown()), req.body) }) as Data;
  // Some pages link to an entry by id, so give a new one from its title.
  if ("id" in list.schema.shape && !data.id) data.id = `${slugify(String(data.title))}-${Date.now().toString(36)}`;
  const item = await db.contentItem.create({
    data: { collection: req.params.key, sortOrder: (last?.sortOrder ?? -1) + 1, data: json(data) },
  });
  res.status(201).json({ item });
});

collections.patch("/:key/:id", async (req, res) => {
  const list = find(req.params.key);
  const { id } = parse(idParam, req.params);
  const current = (await stored(req.params.key, id)).data as Data;
  const changes = parse(z.record(z.string(), z.unknown()), req.body);
  // Merged with the stored entry, so fields the editor does not show are kept.
  const data = parse(list.schema, { ...current, ...changes, ...(current.key ? { key: current.key } : {}) }) as Data;
  res.json({ item: await db.contentItem.update({ where: { id }, data: { data: json(data) } }) });
});

/** Saves a new order: the ids of the list from first to last. */
collections.put("/:key/order", async (req, res) => {
  find(req.params.key);
  const { ids } = parse(z.object({ ids: z.array(z.number().int().positive()).max(200) }), req.body);
  await db.$transaction(
    ids.map((id, sortOrder) => db.contentItem.updateMany({ where: { id, collection: req.params.key }, data: { sortOrder } })),
  );
  res.json({ ok: true });
});

collections.delete("/:key/:id", async (req, res) => {
  const list = find(req.params.key);
  if (list.fixed) throw new HttpError(400, "Entries in this list cannot be deleted.");
  const { id } = parse(idParam, req.params);
  await stored(req.params.key, id);
  if ((await db.contentItem.count({ where: { collection: req.params.key } })) <= 1) {
    throw new HttpError(400, "Keep at least one entry in this list.");
  }
  await db.contentItem.delete({ where: { id } });
  res.json({ ok: true });
});
