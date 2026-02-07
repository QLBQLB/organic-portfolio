"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ImageUpload from "./ImageUpload";
import type { Article } from "@/types";

interface ArticleFormProps {
  initialData?: Article;
  isEdit?: boolean;
  defaultType?: "design-tips" | "ai-news";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ArticleForm({
  initialData,
  isEdit,
  defaultType,
}: ArticleFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);

  const typeFromUrl = searchParams.get("type") as
    | "design-tips"
    | "ai-news"
    | null;
  const articleType = defaultType || typeFromUrl || "design-tips";

  const [form, setForm] = useState({
    type: articleType,
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    content: initialData?.content || "",
    date:
      initialData?.date || new Date().toISOString().split("T")[0],
    category: initialData?.category || "",
    image: initialData?.image || "",
    readTime: initialData?.readTime || "5 min",
    author: initialData?.author || "设计师",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "title" && !isEdit) {
        next.slug = slugify(value);
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const { type, ...articleData } = form;
    const payload = { ...articleData, type };

    try {
      const url = isEdit
        ? `/api/articles/${initialData!.id}`
        : "/api/articles";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/admin/articles");
        router.refresh();
      }
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-[var(--color-sand)] bg-white text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-all text-sm";

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      {/* Type & Title */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            类型 *
          </label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className={inputClass}
            disabled={isEdit}
          >
            <option value="design-tips">设计技巧</option>
            <option value="ai-news">AI 资讯</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            标题 *
          </label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>

      {/* Slug & Category */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            Slug
          </label>
          <input
            name="slug"
            value={form.slug}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            分类标签
          </label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="基础理论、工具推荐..."
            className={inputClass}
          />
        </div>
      </div>

      {/* Date, ReadTime, Author */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            日期
          </label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            阅读时间
          </label>
          <input
            name="readTime"
            value={form.readTime}
            onChange={handleChange}
            placeholder="5 min"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            作者
          </label>
          <input
            name="author"
            value={form.author}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Excerpt */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
          摘要 *
        </label>
        <textarea
          name="excerpt"
          value={form.excerpt}
          onChange={handleChange}
          rows={2}
          className={inputClass}
          required
        />
      </div>

      {/* Cover Image */}
      <ImageUpload
        value={form.image}
        onChange={(v) => setForm((prev) => ({ ...prev, image: v as string }))}
        label="封面图"
      />

      {/* Content */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium text-[var(--color-text-secondary)]">
            正文内容（Markdown）*
          </label>
          <button
            type="button"
            onClick={() => setPreview(!preview)}
            className="text-xs text-[var(--color-primary)] hover:underline"
          >
            {preview ? "编辑" : "预览"}
          </button>
        </div>
        {preview ? (
          <div
            className="prose prose-sm max-w-none p-4 rounded-xl border border-[var(--color-sand)] bg-white min-h-[200px]"
            dangerouslySetInnerHTML={{ __html: simpleMarkdown(form.content) }}
          />
        ) : (
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={15}
            className={`${inputClass} font-mono text-xs`}
            required
          />
        )}
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary px-6 py-2.5 text-sm disabled:opacity-50"
        >
          {saving ? "保存中..." : isEdit ? "更新文章" : "创建文章"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 text-sm rounded-full border border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:bg-[var(--color-cream)] transition-all"
        >
          取消
        </button>
      </div>
    </form>
  );
}

function simpleMarkdown(text: string): string {
  return text
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/^\- (.+)$/gm, "<li>$1</li>")
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\n/g, "<br/>");
}
