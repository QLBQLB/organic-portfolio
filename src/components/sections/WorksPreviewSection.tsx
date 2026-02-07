import Link from "next/link";
import { SectionHeader, WorkCard } from "@/components/ui";
import { works } from "@/data/works";

export default function WorksPreviewSection() {
  // Show first 4 works
  const previewWorks = works.slice(0, 4);

  return (
    <section id="works" className="section-padding">
      <div className="container-organic">
        <SectionHeader
          title="精选作品"
          subtitle="展示部分UI设计与平面设计作品"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {previewWorks.map((work) => (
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

        <div className="text-center mt-12">
          <Link
            href="/works"
            className="btn-secondary inline-flex items-center gap-2"
          >
            查看全部作品
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
