import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { auth } from "./auth/routes.js";
import { cms } from "./cms/index.js";
import { env } from "./config/env.js";
import { MEDIA_DIR } from "./lib/storage.js";
import { errorHandler, unknownRoute } from "./middleware/error.js";
import { forms } from "./public/forms.js";
import { site } from "./public/site.js";
import { track } from "./public/track.js";
import { health } from "./routes/health.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  // The website forwards requests from the same machine; keep the visitor's address.
  app.set("trust proxy", env.TRUST_PROXY);
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());

  app.use("/uploads", express.static(MEDIA_DIR, { index: false, maxAge: "7d" }));
  app.use("/api/health", health);
  app.use("/api/admin/auth", auth);
  app.use("/api/admin", cms);
  app.use("/api/public/site", site);
  app.use("/api/public/track", track);
  app.use("/api/public/forms", forms);

  app.use(unknownRoute);
  app.use(errorHandler);
  return app;
}
