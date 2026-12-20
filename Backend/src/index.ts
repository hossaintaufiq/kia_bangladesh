import { createApp } from "./app.js";
import { usingDefaultPassword } from "./auth/account.js";
import { env, isProduction } from "./config/env.js";

const server = createApp().listen(env.PORT, () => {
  console.log(`API listening on ${env.BACKEND_URL} (${env.NODE_ENV})`);
  if (isProduction && usingDefaultPassword) {
    console.warn("WARNING: the built-in admin password is public. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.");
  }
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
