import { db } from "../db/client.js";
import { newsSchema } from "../schemas/content.js";
import { crud } from "./crud.js";

export const news = crud(db.newsArticle, newsSchema);
