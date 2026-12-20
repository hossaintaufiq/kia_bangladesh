/* The CMS: everything the admin panel reads and changes. All routes need a session. */
import { Router } from "express";
import { requireAdmin } from "../auth/session.js";
import { users } from "./users.js";

export const cms = Router();

cms.use(requireAdmin);
cms.use("/users", users);
