import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/layout";
import { aiNews, getArticleBySlug } from "@/data/articles";

export async function generateStaticParams() {
  return aiNews.map((article) => ({
    slug: article.slug,
  }));
}

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function AINewsDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug, "ai-news");

  if (!article) {
    notFound();
  }

  // Get related articles
  const relatedArticles = aiNews.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <>
      <Header />
      <main className="organic-bg pt-20">
        {/* Article Header */}
        <section className="section-padding pb-0">
          <div className="container-organic max-w-3xl">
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
                    href="/ai-news"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                  >
                    AI资讯
                  </Link>
                </li>
                <li className="text-[var(--color-text-muted)]">/</li>
                <li className="text-[var(--color-text-primary)] truncate max-w-[200px]">
                  {article.title}
                </li>
              </ol>
            </nav>

            {/* Header */}
            <span className="tag-primary mb-4 inline-block">
              {article.category}
            </span>
            <h1 className="text-[var(--color-text-primary)] mb-4">
              {article.title}
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] mb-6">
              {article.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-[var(--color-text-muted)] pb-8 border-b border-[var(--color-sand)]">
              <span>{article.author}</span>
              <span>·</span>
              <time>{article.date}</time>
              <span>·</span>
              <span>{article.readTime} 阅读</span>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12">
          <div className="container-organic max-w-3xl">
            <article className="prose prose-lg max-w-none">
              <div
                className="text-[var(--color-text-secondary)] leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{
                  __html: article.content
                    .replace(
                      /^# (.*$)/gm,
                      '<h1 class="text-3xl font-semibold text-[var(--color-text-primary)] mt-8 mb-4">$1</h1>'
                    )
                    .replace(
                      /^## (.*$)/gm,
                      '<h2 class="text-2xl font-semibold text-[var(--color-text-primary)] mt-8 mb-4">$1</h2>'
                    )
                    .replace(
                      /^### (.*$)/gm,
                      '<h3 class="text-xl font-semibold text-[var(--color-text-primary)] mt-6 mb-3">$1</h3>'
                    )
                    .replace(
                      /^\d+\. \*\*(.*?)\*\* - (.*)$/gm,
                      '<div class="pl-4 border-l-2 border-[var(--color-primary)] my-3"><strong class="text-[var(--color-text-primary)]">$1</strong> - $2</div>'
                    )
                    .replace(/^- (.*$)/gm, '<li class="ml-6 list-disc">$1</li>')
                    .replace(/\n\n/g, '</p><p class="my-4">'),
                }}
              />
            </article>
          </div>
        </section>

        {/* Share & Back */}
        <section className="py-8">
          <div className="container-organic max-w-3xl">
            <div className="flex items-center justify-between py-8 border-t border-[var(--color-sand)]">
              <Link
                href="/ai-news"
                className="flex items-center gap-2 text-[var(--color-primary)] hover:underline"
              >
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
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                返回列表
              </Link>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[var(--color-text-muted)]">
                  分享：
                </span>
                <button className="w-8 h-8 rounded-full bg-[var(--color-cream-dark)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)] hover:text-white transition-all">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </button>
                <button className="w-8 h-8 rounded-full bg-[var(--color-cream-dark)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-primary)] hover:text-white transition-all">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="section-padding bg-[var(--background-alt)]">
            <div className="container-organic max-w-4xl">
              <h2 className="text-2xl text-[var(--color-text-primary)] mb-8 text-center">
                相关资讯
              </h2>
              <div className="grid sm:grid-cols-2 gap-8">
                {relatedArticles.map((relatedArticle) => (
                  <Link
                    key={relatedArticle.id}
                    href={`/ai-news/${relatedArticle.slug}`}
                    className="card-organic p-6 group"
                  >
                    <span className="tag-primary text-xs mb-3 inline-block">
                      {relatedArticle.category}
                    </span>
                    <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors mb-2">
                      {relatedArticle.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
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
