import Image from "next/image";
import Link from "next/link";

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
  return (
    <Link href={`/works/${slug}`} className="group block">
      <article className="card-organic overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6">
          <span className="tag-primary text-xs mb-3 inline-block">
            {category}
          </span>
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-2">
            {title}
          </h3>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.slice(0, 3).map((tag) => (
                <span key={tag} className="tag-organic text-xs">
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
