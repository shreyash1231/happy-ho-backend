import express from "express";
import ArticleController from "../controller/article.controller.js";

const router = express.Router();

// PUBLIC — Resources page par ye hit hoga (sirf active articles)
router.get("/articles", ArticleController.getPublishedArticles);

export default router;