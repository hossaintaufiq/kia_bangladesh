import type { ErrorRequestHandler, RequestHandler } from "express";
import { Prisma } from "../generated/prisma/client.js";
import { HttpError } from "../lib/errors.js";

export const unknownRoute: RequestHandler = (_req, res) => {
  res.status(404).json({ error: "Not found." });
};

/** Turns the database errors a person can act on into plain messages. */
function fromDatabase(err: unknown) {
  if (!(err instanceof Prisma.PrismaClientKnownRequestError)) return null;
  if (err.code === "P2002") return new HttpError(409, "That value is already in use. Choose another one.");
  if (err.code === "P2025") return new HttpError(404, "Item not found.");
  return null;
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const tooLarge = err?.code === "LIMIT_FILE_SIZE" ? new HttpError(413, "That file is too large.") : null;
  const known = err instanceof HttpError ? err : (tooLarge ?? fromDatabase(err));
  if (known) {
    res.status(known.status).json({ error: known.message });
    return;
  }
  // Errors raised by Express itself (bad JSON, body too large) carry a status.
  const status = typeof err?.status === "number" && err.status < 500 ? err.status : 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong." : "Invalid request." });
};
