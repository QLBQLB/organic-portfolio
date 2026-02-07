import { Header, Footer } from "@/components/layout";
import { SectionHeader, ArticleCard } from "@/components/ui";
import { designTips } from "@/data/articles";

export default function DesignTipsPage() {
  return (
    <>
      <Header />
      <main className="organic-bg pt-20">
        <section className="section-padding">
          <div className="container-organic">
            <SectionHeader
              title="设计技巧"
              subtitle="分享设计心得与实用技巧，助你提升设计能力"
            />

            {/* Featured Article */}
            {designTips.length > 0 && (
              <div className="mb-12">
                <ArticleCard
                  title={designTips[0].title}
                  excerpt={designTips[0].excerpt}
                  date={designTips[0].date}
                  image={designTips[0].image}
                  slug={designTips[0].slug}
                  category={designTips[0].category}
                  readTime={designTips[0].readTime}
                  type="design-tips"
                />
              </div>
            )}

            {/* Articles Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {designTips.slice(1).map((article) => (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  date={article.date}
                  image={article.image}
                  slug={article.slug}
                  category={article.category}
                  readTime={article.readTime}
                  type="design-tips"
                />
              ))}
            </div>

            {/* Empty State */}
            {designTips.length === 0 && (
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
