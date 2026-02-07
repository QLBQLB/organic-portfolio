export interface Work {
  id: string;
  slug: string;
  title: string;
  category: "ui" | "graphic";
  categoryLabel: string;
  description: string;
  image: string;
  images: string[];
  tags: string[];
  client?: string;
  year: string;
  tools: string[];
  challenge?: string;
  solution?: string;
  result?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  author: string;
}

export interface ArticlesData {
  designTips: Article[];
  aiNews: Article[];
}
