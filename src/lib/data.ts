import fs from "fs";
import path from "path";
import type { Work, Article, ArticlesData } from "@/types";

const DATA_DIR = path.join(process.cwd(), "src/data");

function readJSON<T>(filename: string): T {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

function writeJSON<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// ── Works ──

export function getAllWorks(): Work[] {
  return readJSON<Work[]>("works.json");
}

export function getWorkById(id: string): Work | undefined {
  return getAllWorks().find((w) => w.id === id);
}

export function createWork(work: Omit<Work, "id">): Work {
  const works = getAllWorks();
  const newWork: Work = { ...work, id: Date.now().toString() };
  works.push(newWork);
  writeJSON("works.json", works);
  return newWork;
}

export function updateWork(id: string, updates: Partial<Work>): Work | null {
  const works = getAllWorks();
  const index = works.findIndex((w) => w.id === id);
  if (index === -1) return null;
  works[index] = { ...works[index], ...updates, id };
  writeJSON("works.json", works);
  return works[index];
}

export function deleteWork(id: string): boolean {
  const works = getAllWorks();
  const filtered = works.filter((w) => w.id !== id);
  if (filtered.length === works.length) return false;
  writeJSON("works.json", filtered);
  return true;
}

// ── Articles ──

function getArticlesData(): ArticlesData {
  return readJSON<ArticlesData>("articles.json");
}

export function getAllArticles(
  type: "design-tips" | "ai-news"
): Article[] {
  const data = getArticlesData();
  return type === "design-tips" ? data.designTips : data.aiNews;
}

export function getArticleById(
  id: string,
  type: "design-tips" | "ai-news"
): Article | undefined {
  return getAllArticles(type).find((a) => a.id === id);
}

export function createArticle(
  article: Omit<Article, "id">,
  type: "design-tips" | "ai-news"
): Article {
  const data = getArticlesData();
  const newArticle: Article = { ...article, id: Date.now().toString() };
  const key = type === "design-tips" ? "designTips" : "aiNews";
  data[key].push(newArticle);
  writeJSON("articles.json", data);
  return newArticle;
}

export function updateArticle(
  id: string,
  updates: Partial<Article>,
  type: "design-tips" | "ai-news"
): Article | null {
  const data = getArticlesData();
  const key = type === "design-tips" ? "designTips" : "aiNews";
  const index = data[key].findIndex((a) => a.id === id);
  if (index === -1) return null;
  data[key][index] = { ...data[key][index], ...updates, id };
  writeJSON("articles.json", data);
  return data[key][index];
}

export function deleteArticle(
  id: string,
  type: "design-tips" | "ai-news"
): boolean {
  const data = getArticlesData();
  const key = type === "design-tips" ? "designTips" : "aiNews";
  const original = data[key].length;
  data[key] = data[key].filter((a) => a.id !== id);
  if (data[key].length === original) return false;
  writeJSON("articles.json", data);
  return true;
}
