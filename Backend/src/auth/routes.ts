import { Router } from "express";
import { rateLimit, type Options } from "express-rate-limit";
import { z } from "zod";
import { HttpError } from "../lib/errors.js";
import { parse } from "../lib/validate.js";
import { ADMIN_ACCOUNT } from "./account.js";
import { sameSecret } from "./password.js";
import { cookieOptions, createSession, requireAdmin, SESSION_COOKIE } from "./session.js";

const credentials = z.object({ email: z.string().trim().toLowerCase(), password: z.string().min(1).max(200) });

// Only failed attempts count towards the limits.
const limit = (max: number, options: Partial<Options> = {}) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: max,
    skipSuccessfulRequests: true,
    message: { error: "Too many attempts. Try again in 15 minutes." },
    ...options,
  });

// Per visitor, then for everyone together: a faked address cannot get past the second.
const limiters = [limit(10), limit(100, { keyGenerator: () => "all-visitors" })];

const account = () => ({ email: ADMIN_ACCOUNT.email, name: ADMIN_ACCOUNT.name, role: ADMIN_ACCOUNT.role });

export const auth = Router();

auth.post("/login", ...limiters, (req, res) => {
  const { email, password } = parse(credentials, req.body);
  // Both are always checked, so timing does not reveal which one was wrong.
  const emailOk = sameSecret(email, ADMIN_ACCOUNT.email.toLowerCase());
  const passwordOk = sameSecret(password, ADMIN_ACCOUNT.password);
  if (!emailOk || !passwordOk) throw new HttpError(401, "Wrong email or password.");

  const { token, maxAge } = createSession();
  res.cookie(SESSION_COOKIE, token, { ...cookieOptions, maxAge }).json({ user: account() });
});

auth.post("/logout", (_req, res) => {
  res.clearCookie(SESSION_COOKIE, cookieOptions).json({ ok: true });
});

auth.get("/me", requireAdmin, (_req, res) => {
  res.json({ user: account() });
});
