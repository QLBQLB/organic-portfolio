import fs from "fs";
import path from "path";
import type { Article, ArticlesData } from "@/types";

export type { Article };

function getArticlesData(): ArticlesData {
  const filePath = path.join(process.cwd(), "src/data/articles.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

export const designTips: Article[] = getArticlesData().designTips;
export const aiNews: Article[] = getArticlesData().aiNews;

export function getArticleBySlug(
  slug: string,
  type: "design-tips" | "ai-news"
): Article | undefined {
  const data = getArticlesData();
  const articles = type === "design-tips" ? data.designTips : data.aiNews;
  return articles.find((article) => article.slug === slug);
}
