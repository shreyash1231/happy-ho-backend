import express from "express";
import AdminController from "../controller/admin.controller.js";
import ArticleController from "../controller/article.controller.js";
import { adminAuthMiddleware } from "../middleware/AdminauthMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", AdminController.register);
router.post("/login", AdminController.login);

// Protected routes
router.get("/bookings", adminAuthMiddleware, AdminController.getAllBookings);
router.get("/getbookingdatabyid/:id", adminAuthMiddleware, AdminController.getBookingById);

// Protected routes — Articles (admin panel CRUD)
router.get("/articles", adminAuthMiddleware, ArticleController.getAllArticlesAdmin);
router.post("/articles", adminAuthMiddleware, ArticleController.createArticle);
router.put("/articles/:id", adminAuthMiddleware, ArticleController.updateArticle);
router.delete("/articles/:id", adminAuthMiddleware, ArticleController.deleteArticle);

export default router;