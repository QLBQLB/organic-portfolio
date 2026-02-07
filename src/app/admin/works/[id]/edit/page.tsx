"use client";

import { useEffect, useState, use } from "react";
import WorkForm from "@/components/admin/WorkForm";
import type { Work } from "@/types";

export default function EditWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [work, setWork] = useState<Work | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/works/${id}`)
      .then((res) => res.json())
      .then((data) => setWork(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">加载中...</p>
      </div>
    );
  }

  if (!work) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">作品不存在</p>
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
          编辑作品
        </h1>
        <p className="text-[var(--color-text-muted)] text-sm mt-1">
          {work.title}
        </p>
      </div>
      <WorkForm initialData={work} isEdit />
    </div>
  );
}
