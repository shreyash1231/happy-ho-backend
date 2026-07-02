// models/Article.model.ts

import mongoose, { Schema, Document, Model } from "mongoose";

export interface IArticle extends Document {
  articleName: string;
  articleText: string;
  articleLink: string;
  articleLogo: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const articleSchema = new Schema<IArticle>(
  {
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
  },
  {
    timestamps: true,
  }
);

const Article: Model<IArticle> =
  mongoose.models.Article || mongoose.model<IArticle>("Article", articleSchema);

export default Article;