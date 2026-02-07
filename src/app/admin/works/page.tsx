"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import type { Work } from "@/types";

export default function AdminWorksPage() {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadWorks = async () => {
    try {
      const res = await fetch("/api/works");
      const data = await res.json();
      setWorks(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorks();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    await fetch(`/api/works/${deleteId}`, { method: "DELETE" });
    setDeleteId(null);
    loadWorks();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-[var(--color-text-muted)]">加载中...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-2xl font-semibold text-[var(--color-text-primary)]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            作品管理
          </h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">
            共 {works.length} 个作品
          </p>
        </div>
        <Link href="/admin/works/new" className="btn-primary px-5 py-2.5 text-sm">
          + 新建作品
        </Link>
      </div>

      {works.length === 0 ? (
        <div className="card-organic p-12 text-center">
          <p className="text-[var(--color-text-muted)]">暂无作品，点击上方按钮创建</p>
        </div>
      ) : (
        <div className="space-y-3">
          {works.map((work) => (
            <div
              key={work.id}
              className="card-organic p-4 flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-lg bg-[var(--color-sand)]/30 overflow-hidden flex-shrink-0">
                {work.image ? (
                  <img
                    src={work.image}
                    alt={work.title}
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
                  {work.title}
                </p>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {work.categoryLabel} · {work.year} · {work.tags.join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/admin/works/${work.id}/edit`}
                  className="px-3 py-1.5 text-xs rounded-lg border border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all"
                >
                  编辑
                </Link>
                <button
                  onClick={() => setDeleteId(work.id)}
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
        title="删除作品"
        message="确定要删除这个作品吗？此操作不可撤销。"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
