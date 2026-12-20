import type { CookieOptions, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env, isProduction } from "../config/env.js";
import { HttpError } from "../lib/errors.js";
import { ADMIN_ACCOUNT } from "./account.js";

export const SESSION_COOKIE = "kia_admin";
const HOURS = 8;

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: isProduction,
  path: "/",
};

export const createSession = () => ({
  token: jwt.sign({ sub: ADMIN_ACCOUNT.email }, env.JWT_SECRET, { expiresIn: `${HOURS}h`, algorithm: "HS256" }),
  maxAge: HOURS * 60 * 60 * 1000,
});

export const requireAdmin: RequestHandler = (req, _res, next) => {
  try {
    const payload = jwt.verify(String(req.cookies?.[SESSION_COOKIE] ?? ""), env.JWT_SECRET, { algorithms: ["HS256"] });
    // A session for an account that has since changed is no longer valid.
    if (typeof payload === "string" || payload.sub !== ADMIN_ACCOUNT.email) throw new Error("other account");
    next();
  } catch {
    next(new HttpError(401, "Please sign in."));
  }
};
