"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import type { Article } from "@/types";

type ArticleType = "design-tips" | "ai-news";

export default function AdminArticlesPage() {
  const searchParams = useSearchParams();
  const initialType = (searchParams.get("type") as ArticleType) || "design-tips";

  const [activeType, setActiveType] = useState<ArticleType>(initialType);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadArticles = async (type: ArticleType) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/articles?type=${type}`);
      const data = await res.json();
      setArticles(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticles(activeType);
  }, [activeType]);

  const handleDelete = async () => {
    if (!deleteId) return;
    await fetch(`/api/articles/${deleteId}?type=${activeType}`, {
      method: "DELETE",
    });
    setDeleteId(null);
    loadArticles(activeType);
  };

  const tabs: { value: ArticleType; label: string }[] = [
    { value: "design-tips", label: "设计技巧" },
    { value: "ai-news", label: "AI 资讯" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-2xl font-semibold text-[var(--color-text-primary)]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            文章管理
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">
            共 {articles.length} 篇文章
          </p>
        </div>
        <Link
          href={`/admin/articles/new?type=${activeType}`}
          className="btn-primary px-5 py-2.5 text-sm"
        >
          + 新建文章
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveType(tab.value)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              activeType === tab.value
                ? "bg-[var(--color-primary)] text-white"
                : "bg-white border border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-32">
          <p className="text-[var(--color-text-muted)]">加载中...</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="card-organic p-12 text-center">
          <p className="text-[var(--color-text-muted)]">暂无文章，点击上方按钮创建</p>
        </div>
      ) : (
        <div className="space-y-3">
          {articles.map((article) => (
            <div
              key={article.id}
              className="card-organic p-4 flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-lg bg-[var(--color-sand)]/30 overflow-hidden flex-shrink-0">
                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[var(--color-text-muted)]">
                    无图
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[var(--color-text-primary)] truncate">
                  {article.title}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {article.category} · {article.date} · {article.readTime}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/admin/articles/${article.id}/edit?type=${activeType}`}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all"
                >
                  编辑
                </Link>
                <button
                  onClick={() => setDeleteId(article.id)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-all"
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="删除文章"
        message="确定要删除这篇文章吗？此操作不可撤销。"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
