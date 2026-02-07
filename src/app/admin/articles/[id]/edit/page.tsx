"use client";

import { useEffect, useState, use } from "react";
import { useSearchParams } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";
import type { Article } from "@/types";

export default function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const type = (searchParams.get("type") as "design-tips" | "ai-news") || "design-tips";

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/articles/${id}?type=${type}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .finally(() => setLoading(false));
  }, [id, type]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">加载中...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">文章不存在</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          编辑文章
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          {article.title}
        </p>
      </div>
      <ArticleForm initialData={article} isEdit defaultType={type} />
    </div>
  );
}
