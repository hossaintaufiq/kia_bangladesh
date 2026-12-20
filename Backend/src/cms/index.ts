/* The CMS: everything the admin panel reads and changes. All routes need a session. */
import { Router } from "express";
import { requireAdmin } from "../auth/session.js";
import { db } from "../db/client.js";
import { heroSlideSchema, servicePackageSchema, showroomSchema } from "../schemas/content.js";
import { crud } from "./crud.js";
import { news } from "./news.js";
import { profile, settings } from "./settings.js";
import { users } from "./users.js";
import { vehicles } from "./vehicles.js";

export const cms = Router();

cms.use(requireAdmin);
cms.use("/users", users);
cms.use("/vehicles", vehicles);
cms.use("/news", news);
cms.use("/hero-slides", crud(db.heroSlide, heroSlideSchema));
cms.use("/showrooms", crud(db.showroom, showroomSchema));
cms.use("/service-packages", crud(db.servicePackage, servicePackageSchema));
cms.use("/settings", settings);
cms.use("/profile", profile);
