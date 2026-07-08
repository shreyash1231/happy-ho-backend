// models/Article.model.ts
import mongoose, { Schema } from "mongoose";
const articleSchema = new Schema({
    articleName: {
        type: String,
        required: true,
        trim: true,
    },
    articleText: {
        type: String,
        required: true,
        trim: true,
    },
    articleLink: {
        type: String,
        required: true,
        trim: true,
    },
    articleLogo: {
        type: String, // image URL (hosted externally, e.g. Cloudinary / any image host)
        required: true,
        trim: true,
    },
    isActive: {
        type: Boolean,
        default: true, // toggle to hide an article without deleting it
    },
}, {
    timestamps: true,
});
const Article = mongoose.models.Article || mongoose.model("Article", articleSchema);
export default Article;
