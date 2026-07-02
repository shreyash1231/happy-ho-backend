// controllers/article.controller.ts
import Article from "../model/Article.model.js";
class ArticleController {
    // PUBLIC — used by the Resources page on the website
    static async getPublishedArticles(req, res) {
        try {
            const articles = await Article.find({ isActive: true })
                .sort({ createdAt: -1 })
                .lean();
            return res.status(200).json({
                success: true,
                count: articles.length,
                data: articles,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
    // ADMIN — list all articles (active + inactive) for the admin panel table
    static async getAllArticlesAdmin(req, res) {
        try {
            const articles = await Article.find().sort({ createdAt: -1 }).lean();
            return res.status(200).json({
                success: true,
                count: articles.length,
                data: articles,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
    // ADMIN — create a new article
    static async createArticle(req, res) {
        try {
            const { articleName, articleText, articleLink, articleLogo } = req.body;
            if (!articleName || !articleText || !articleLink || !articleLogo) {
                return res.status(400).json({
                    success: false,
                    message: "articleName, articleText, articleLink and articleLogo are all required",
                });
            }
            const article = await Article.create({
                articleName,
                articleText,
                articleLink,
                articleLogo,
            });
            return res.status(201).json({
                success: true,
                message: "Article created successfully",
                data: article,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
    // ADMIN — update an existing article
    static async updateArticle(req, res) {
        try {
            const { id } = req.params;
            const { articleName, articleText, articleLink, articleLogo, isActive } = req.body;
            const article = await Article.findByIdAndUpdate(id, { articleName, articleText, articleLink, articleLogo, isActive }, { new: true, runValidators: true });
            if (!article) {
                return res.status(404).json({
                    success: false,
                    message: "Article not found",
                });
            }
            return res.status(200).json({
                success: true,
                message: "Article updated successfully",
                data: article,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
    // ADMIN — delete an article
    static async deleteArticle(req, res) {
        try {
            const { id } = req.params;
            const article = await Article.findByIdAndDelete(id);
            if (!article) {
                return res.status(404).json({
                    success: false,
                    message: "Article not found",
                });
            }
            return res.status(200).json({
                success: true,
                message: "Article deleted successfully",
            });
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
}
export default ArticleController;
