"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Work, Article } from "@/types";

interface Stats {
  works: number;
  designTips: number;
  aiNews: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ works: 0, designTips: 0, aiNews: 0 });
  const [recentWorks, setRecentWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [worksRes, tipsRes, newsRes] = await Promise.all([
          fetch("/api/works"),
          fetch("/api/articles?type=design-tips"),
          fetch("/api/articles?type=ai-news"),
        ]);
        const works: Work[] = await worksRes.json();
        const tips: Article[] = await tipsRes.json();
        const news: Article[] = await newsRes.json();

        setStats({
          works: works.length,
          designTips: tips.length,
          aiNews: news.length,
        });
        setRecentWorks(works.slice(-3).reverse());
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">加载中...</p>
      </div>
    );
  }

  const statCards = [
    { label: "作品", count: stats.works, href: "/admin/works", color: "var(--color-primary)" },
    { label: "设计技巧", count: stats.designTips, href: "/admin/articles?type=design-tips", color: "var(--color-secondary)" },
    { label: "AI 资讯", count: stats.aiNews, href: "/admin/articles?type=ai-news", color: "var(--color-accent)" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          仪表盘
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          管理你的作品集和文章内容
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="card-organic p-6 hover:shadow-lg transition-shadow"
          >
            <p className="text-sm text-[var(--color-text-muted)] mb-1">{card.label}</p>
            <p className="text-3xl font-bold" style={{ color: card.color }}>
              {card.count}
            </p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-10">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
          快捷操作
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/works/new" className="btn-primary px-5 py-2.5 text-sm">
            + 新建作品
          </Link>
          <Link
            href="/admin/articles/new?type=design-tips"
            className="px-5 py-2.5 text-sm rounded-full border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all"
          >
            + 新建设计技巧
          </Link>
          <Link
            href="/admin/articles/new?type=ai-news"
            className="px-5 py-2.5 text-sm rounded-full border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all"
          >
            + 新建 AI 资讯
          </Link>
        </div>
      </div>

      {/* Recent Works */}
      {recentWorks.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
            最近作品
          </h2>
          <div className="space-y-3">
            {recentWorks.map((work) => (
              <Link
                key={work.id}
                href={`/admin/works/${work.id}/edit`}
                className="card-organic p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-[var(--color-sand)]/30 flex items-center justify-center text-[var(--color-text-muted)] text-xs flex-shrink-0">
                  {work.categoryLabel}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text-primary)] truncate">
                    {work.title}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {work.year} · {work.tags.join(", ")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
