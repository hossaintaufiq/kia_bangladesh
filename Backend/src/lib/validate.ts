import { z } from "zod";
import { HttpError } from "./errors.js";

/** Parses input with a zod schema, or answers 400 naming the first bad field. */
export function parse<T extends z.ZodType>(schema: T, input: unknown): z.output<T> {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const issue = result.error.issues[0]!;
  const field = issue.path.join(".");
  throw new HttpError(400, field ? `${field}: ${issue.message}` : issue.message, result.error.issues);
}

export const idParam = z.object({ id: z.coerce.number().int().positive() });
