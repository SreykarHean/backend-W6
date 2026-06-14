import { Router } from "express";
import { getAllCategories, getArticlesByCategory } from "../controllers/articleController.js";

const categoryRouter = Router();

categoryRouter.get("/", getAllCategories);
categoryRouter.get("/:id/articles", getArticlesByCategory);

export default categoryRouter;