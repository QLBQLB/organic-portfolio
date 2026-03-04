'use client';

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

interface WorkCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  tags?: string[];
}

export default function WorkCard({
  title,
  category,
  image,
  slug,
  tags = [],
}: WorkCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/works/${slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article className="glass-card overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-300">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-bg-card)]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Neon overlay on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: isHovered
                ? 'linear-gradient(to top, var(--color-primary-glow), transparent)'
                : 'transparent'
            }}
          />
          {/* Glow effect */}
          {isHovered && (
            <div
              className="absolute inset-0 opacity-50 transition-opacity duration-300"
              style={{
                boxShadow: 'inset 0 0 60px var(--color-primary-glow)'
              }}
            />
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <span className="tag-neon text-xs mb-3 inline-block">
            {category}
          </span>
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
            {title}
          </h3>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)] transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
