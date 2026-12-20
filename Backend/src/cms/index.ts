/* The CMS: everything the admin panel reads and changes. All routes need a session. */
import { Router } from "express";
import { requireAdmin } from "../auth/session.js";
import { db } from "../db/client.js";
import { heroSlideSchema, servicePackageSchema, showroomSchema } from "../schemas/content.js";
import { brochures } from "./brochures.js";
import { collections } from "./collections.js";
import { crud } from "./crud.js";
import { leads } from "./leads.js";
import { media } from "./media.js";
import { news } from "./news.js";
import { overview } from "./overview.js";
import { profile, settings } from "./settings.js";
import { users } from "./users.js";
import { vehicles } from "./vehicles.js";

export const cms = Router();

cms.use(requireAdmin);
cms.use("/overview", overview);
cms.use("/leads", leads);
cms.use("/users", users);
cms.use("/collections", collections);
cms.use("/media", media);
cms.use("/brochures", brochures);
cms.use("/vehicles", vehicles);
cms.use("/news", news);
cms.use("/hero-slides", crud(db.heroSlide, heroSlideSchema, { keepOne: true }));
cms.use("/showrooms", crud(db.showroom, showroomSchema, { keepOne: true }));
cms.use("/service-packages", crud(db.servicePackage, servicePackageSchema, { keepOne: true }));
cms.use("/settings", settings);
cms.use("/profile", profile);
