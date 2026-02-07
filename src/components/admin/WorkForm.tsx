"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "./ImageUpload";
import type { Work } from "@/types";

interface WorkFormProps {
  initialData?: Work;
  isEdit?: boolean;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function WorkForm({ initialData, isEdit }: WorkFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    category: initialData?.category || ("ui" as "ui" | "graphic"),
    categoryLabel: initialData?.categoryLabel || "UI设计",
    description: initialData?.description || "",
    image: initialData?.image || "",
    images: initialData?.images || ([] as string[]),
    tags: initialData?.tags?.join(", ") || "",
    client: initialData?.client || "",
    year: initialData?.year || new Date().getFullYear().toString(),
    tools: initialData?.tools?.join(", ") || "",
    challenge: initialData?.challenge || "",
    solution: initialData?.solution || "",
    result: initialData?.result || "",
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
      if (name === "category") {
        next.categoryLabel = value === "ui" ? "UI设计" : "平面设计";
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      tools: form.tools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const url = isEdit ? `/api/works/${initialData!.id}` : "/api/works";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push("/admin/works");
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
      {/* Title & Slug */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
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
      </div>

      {/* Category & Year */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            分类 *
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="ui">UI设计</option>
            <option value="graphic">平面设计</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            年份
          </label>
          <input
            name="year"
            value={form.year}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            客户
          </label>
          <input
            name="client"
            value={form.client}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
          描述 *
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className={inputClass}
          required
        />
      </div>

      {/* Tags & Tools */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            标签（逗号分隔）
          </label>
          <input
            name="tags"
            value={form.tags}
            onChange={handleChange}
            placeholder="移动端, 金融, 用户体验"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            工具（逗号分隔）
          </label>
          <input
            name="tools"
            value={form.tools}
            onChange={handleChange}
            placeholder="Figma, Photoshop"
            className={inputClass}
          />
        </div>
      </div>

      {/* Images */}
      <ImageUpload
        value={form.image}
        onChange={(v) => setForm((prev) => ({ ...prev, image: v as string }))}
        label="主图"
      />
      <ImageUpload
        value={form.images}
        onChange={(v) =>
          setForm((prev) => ({ ...prev, images: v as string[] }))
        }
        multiple
        label="作品图片集"
      />

      {/* Challenge / Solution / Result */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            挑战
          </label>
          <textarea
            name="challenge"
            value={form.challenge}
            onChange={handleChange}
            rows={2}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            解决方案
          </label>
          <textarea
            name="solution"
            value={form.solution}
            onChange={handleChange}
            rows={2}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5">
            成果
          </label>
          <textarea
            name="result"
            value={form.result}
            onChange={handleChange}
            rows={2}
            className={inputClass}
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary px-6 py-2.5 text-sm disabled:opacity-50"
        >
          {saving ? "保存中..." : isEdit ? "更新作品" : "创建作品"}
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
