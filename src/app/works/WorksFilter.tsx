"use client";

import { useState } from "react";
import { WorkCard } from "@/components/ui";
import type { Work } from "@/types";

type Category = "all" | "ui" | "graphic";

const categories = [
  { value: "all" as Category, label: "全部作品" },
  { value: "ui" as Category, label: "UI设计" },
  { value: "graphic" as Category, label: "平面设计" },
];

export default function WorksFilter({ works }: { works: Work[] }) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredWorks =
    activeCategory === "all"
      ? works
      : works.filter((work) => work.category === activeCategory);

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => setActiveCategory(category.value)}
            className={`px-6 py-2.5 rounded-full font-medium transition-all ${
              activeCategory === category.value
                ? "bg-[var(--color-primary)] text-white"
                : "bg-white border border-[var(--color-sand)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Works Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredWorks.map((work) => (
          <WorkCard
            key={work.id}
            title={work.title}
            category={work.categoryLabel}
            image={work.image}
            slug={work.slug}
            tags={work.tags}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredWorks.length === 0 && (
        <div className="text-center py-16">
          <p className="text-[var(--color-text-muted)]">该分类暂无作品</p>
        </div>
      )}
    </>
  );
}
