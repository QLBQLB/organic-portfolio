import { Header, Footer } from "@/components/layout";
import { SectionHeader, ArticleCard } from "@/components/ui";
import { aiNews } from "@/data/articles";

export default function AINewsPage() {
  return (
    <>
      <Header />
      <main className="organic-bg pt-20">
        <section className="section-padding">
          <div className="container-organic">
            <SectionHeader
              title="AI资讯"
              subtitle="探索人工智能在设计领域的最新动态与应用趋势"
            />

            {/* Featured Article */}
            {aiNews.length > 0 && (
              <div className="mb-12">
                <ArticleCard
                  title={aiNews[0].title}
                  excerpt={aiNews[0].excerpt}
                  date={aiNews[0].date}
                  image={aiNews[0].image}
                  slug={aiNews[0].slug}
                  category={aiNews[0].category}
                  readTime={aiNews[0].readTime}
                  type="ai-news"
                />
              </div>
            )}

            {/* Articles Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {aiNews.slice(1).map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  date={article.date}
                  image={article.image}
                  slug={article.slug}
                  category={article.category}
                  readTime={article.readTime}
                  type="ai-news"
                />
              ))}
            </div>

            {/* Empty State */}
            {aiNews.length === 0 && (
              <div className="text-center py-16">
                <p className="text-[var(--color-text-muted)]">暂无文章</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
