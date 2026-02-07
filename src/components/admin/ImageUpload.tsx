"use client";

import { useRef, useState } from "react";

interface ImageUploadProps {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  multiple = false,
  label = "上传图片",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const urls = Array.isArray(value) ? value : value ? [value] : [];

  const handleUpload = async (files: FileList) => {
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (res.ok) {
          const data = await res.json();
          uploaded.push(data.url);
        }
      }

      if (multiple) {
        onChange([...urls, ...uploaded]);
      } else {
        onChange(uploaded[0] || "");
      }
    } catch {
      // ignore
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (index: number) => {
    if (multiple) {
      const next = urls.filter((_, i) => i !== index);
      onChange(next);
    } else {
      onChange("");
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">
        {label}
      </label>

      {/* Preview */}
      {urls.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-3">
          {urls.map((url, i) => (
            <div key={i} className="relative group w-24 h-24 rounded-lg overflow-hidden border border-[var(--color-sand)]">
              <img src={url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      <div
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-[var(--color-sand)] rounded-xl p-6 text-center cursor-pointer hover:border-[var(--color-primary)] hover:bg-[var(--color-cream)] transition-all"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple={multiple}
          className="hidden"
          onChange={(e) => e.target.files && handleUpload(e.target.files)}
        />
        {uploading ? (
          <p className="text-sm text-[var(--color-text-muted)]">上传中...</p>
        ) : (
          <p className="text-sm text-[var(--color-text-muted)]">
            点击或拖拽上传{multiple ? "（支持多张）" : ""}
          </p>
        )}
      </div>

      {/* URL Input fallback */}
      {!multiple && (
        <input
          type="text"
          value={typeof value === "string" ? value : ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="或直接输入图片 URL"
          className="mt-2 w-full px-3 py-2 text-sm rounded-lg border border-[var(--color-sand)] bg-white focus:outline-none focus:border-[var(--color-primary)] transition-all"
        />
      )}
    </div>
  );
}
