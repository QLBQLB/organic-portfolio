"use client";

import { useSearchParams } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";

export default function NewArticlePage() {
  const searchParams = useSearchParams();
  const type = (searchParams.get("type") as "design-tips" | "ai-news") || "design-tips";

  return (
    <div>
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold text-[var(--color-text-primary)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          新建文章
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          {type === "design-tips" ? "设计技巧" : "AI 资讯"}
        </p>
      </div>
      <ArticleForm defaultType={type} />
    </div>
  );
}
