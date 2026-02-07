import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/layout";
import { works, getWorkBySlug } from "@/data/works";

export async function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug,
  }));
}

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  // Get related works (same category, excluding current)
  const relatedWorks = works
    .filter((w) => w.category === work.category && w.id !== work.id)
    .slice(0, 2);

  return (
    <>
      <Header />
      <main className="organic-bg pt-20">
        {/* Hero */}
        <section className="section-padding pb-0">
          <div className="container-organic">
            {/* Breadcrumb */}
            <nav className="mb-8">
              <ol className="flex items-center gap-2 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                  >
                    首页
                  </Link>
                </li>
                <li className="text-[var(--color-text-muted)]">/</li>
                <li>
                  <Link
                    href="/works"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                  >
                    作品集
                  </Link>
                </li>
                <li className="text-[var(--color-text-muted)]">/</li>
                <li className="text-[var(--color-text-primary)]">
                  {work.title}
                </li>
              </ol>
            </nav>

            {/* Header */}
            <div className="max-w-3xl">
              <span className="tag-primary mb-4 inline-block">
                {work.categoryLabel}
              </span>
              <h1 className="text-[var(--color-text-primary)] mb-4">
                {work.title}
              </h1>
              <p className="text-lg text-[var(--color-text-secondary)]">
                {work.description}
              </p>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-8 mt-8 pt-8 border-t border-[var(--color-sand)]">
              {work.client && (
                <div>
                  <span className="text-sm text-[var(--color-text-muted)] block">
                    客户
                  </span>
                  <span className="text-[var(--color-text-primary)] font-medium">
                    {work.client}
                  </span>
                </div>
              )}
              <div>
                <span className="text-sm text-[var(--color-text-muted)] block">
                  年份
                </span>
                <span className="text-[var(--color-text-primary)] font-medium">
                  {work.year}
                </span>
              </div>
              <div>
                <span className="text-sm text-[var(--color-text-muted)] block">
                  工具
                </span>
                <span className="text-[var(--color-text-primary)] font-medium">
                  {work.tools.join(", ")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Image */}
        <section className="py-12">
          <div className="container-organic">
            <div className="relative aspect-[16/9] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-sand)]">
              <div className="absolute inset-0 flex items-center justify-center text-[var(--color-text-muted)]">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p>项目主图</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Details */}
        <section className="section-padding pt-0">
          <div className="container-organic">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {work.challenge && (
                  <div>
                    <h2 className="text-2xl text-[var(--color-text-primary)] mb-4">
                      挑战
                    </h2>
                    <p className="text-[var(--color-text-secondary)]">
                      {work.challenge}
                    </p>
                  </div>
                )}

                {work.solution && (
                  <div>
                    <h2 className="text-2xl text-[var(--color-text-primary)] mb-4">
                      解决方案
                    </h2>
                    <p className="text-[var(--color-text-secondary)]">
                      {work.solution}
                    </p>
                  </div>
                )}

                {work.result && (
                  <div>
                    <h2 className="text-2xl text-[var(--color-text-primary)] mb-4">
                      成果
                    </h2>
                    <p className="text-[var(--color-text-secondary)]">
                      {work.result}
                    </p>
                  </div>
                )}

                {/* Gallery */}
                <div>
                  <h2 className="text-2xl text-[var(--color-text-primary)] mb-6">
                    项目展示
                  </h2>
                  <div className="space-y-6">
                    {work.images.map((image, index) => (
                      <div
                        key={index}
                        className="relative aspect-[4/3] rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-sand)]"
                      >
                        <div className="absolute inset-0 flex items-center justify-center text-[var(--color-text-muted)]">
                          <div className="text-center">
                            <svg
                              className="w-12 h-12 mx-auto mb-2 opacity-50"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <p className="text-sm">展示图 {index + 1}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="card-organic p-6 sticky top-28">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                    项目标签
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {work.tags.map((tag) => (
                      <span key={tag} className="tag-organic">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-[var(--color-sand)]">
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                      感兴趣？
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-4">
                      如果您有类似的项目需求，欢迎与我联系讨论。
                    </p>
                    <Link href="/#contact" className="btn-primary block text-center">
                      联系我
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Works */}
        {relatedWorks.length > 0 && (
          <section className="section-padding bg-[var(--background-alt)]">
            <div className="container-organic">
              <h2 className="text-2xl text-[var(--color-text-primary)] mb-8 text-center">
                相关作品
              </h2>
              <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {relatedWorks.map((relatedWork) => (
                  <Link
                    key={relatedWork.id}
                    href={`/works/${relatedWork.slug}`}
                    className="card-organic overflow-hidden group"
                  >
                    <div className="relative aspect-[4/3] bg-[var(--color-sand)]">
                      <div className="absolute inset-0 flex items-center justify-center text-[var(--color-text-muted)]">
                        <svg
                          className="w-12 h-12 opacity-50"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="tag-primary text-xs mb-2 inline-block">
                        {relatedWork.categoryLabel}
                      </span>
                      <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                        {relatedWork.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
