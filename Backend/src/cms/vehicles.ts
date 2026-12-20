import { Router } from "express";
import { db } from "../db/client.js";
import { notFound } from "../lib/errors.js";
import { idParam, parse } from "../lib/validate.js";
import { blankContent, blankTrim, newVehicleSchema, vehicleSchema } from "../schemas/vehicle.js";

const include = { trims: { orderBy: { sortOrder: "asc" } } } as const;

export const vehicles = Router();

vehicles.get("/", async (_req, res) => {
  res.json({ vehicles: await db.vehicle.findMany({ include, orderBy: [{ displayOrder: "asc" }, { id: "asc" }] }) });
});

vehicles.get("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  const vehicle = await db.vehicle.findUnique({ where: { id }, include });
  if (!vehicle) throw notFound("Vehicle");
  res.json({ vehicle });
});

// A new vehicle starts as a draft, so it is not on the website until published.
vehicles.post("/", async (req, res) => {
  const data = parse(newVehicleSchema, req.body);
  const last = await db.vehicle.aggregate({ _max: { displayOrder: true } });
  const vehicle = await db.vehicle.create({
    data: {
      ...data,
      displayOrder: (last._max.displayOrder ?? -1) + 1,
      hasVideos: false,
      content: blankContent(data.name),
      trims: { create: [blankTrim] },
    },
    include,
  });
  res.status(201).json({ vehicle });
});

vehicles.patch("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  const { trims, ...data } = parse(vehicleSchema, req.body);
  // The editor sends the whole trim list, so it replaces the stored one.
  const vehicle = await db.vehicle.update({
    where: { id },
    data: {
      ...data,
      ...(trims && { trims: { deleteMany: {}, create: trims.map((trim, sortOrder) => ({ ...trim, sortOrder })) } }),
    },
    include,
  });
  res.json({ vehicle });
});

vehicles.delete("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  await db.vehicle.delete({ where: { id } });
  res.json({ ok: true });
});
