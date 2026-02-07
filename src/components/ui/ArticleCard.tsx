import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
  category: string;
  readTime?: string;
  type: "design-tips" | "ai-news";
}

export default function ArticleCard({
  title,
  excerpt,
  date,
  image,
  slug,
  category,
  readTime = "5 min",
  type,
}: ArticleCardProps) {
  const href = type === "design-tips" ? `/design-tips/${slug}` : `/ai-news/${slug}`;

  return (
    <Link href={href} className="group block">
      <article className="card-organic overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)] mb-3">
            <span className="tag-primary text-xs">{category}</span>
            <span>·</span>
            <time>{date}</time>
            <span>·</span>
            <span>{readTime}</span>
          </div>

          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2 mb-2">
            {title}
          </h3>

          <p className="text-[var(--color-text-secondary)] text-sm line-clamp-2 flex-1">
            {excerpt}
          </p>

          <div className="mt-4 flex items-center text-[var(--color-primary)] text-sm font-medium">
            阅读更多
            <svg
              className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}
