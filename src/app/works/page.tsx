import { Header, Footer } from "@/components/layout";
import { SectionHeader } from "@/components/ui";
import { works } from "@/data/works";
import WorksFilter from "./WorksFilter";

export const dynamic = "force-dynamic";

export default function WorksPage() {
  return (
    <>
      <Header />
      <main className="organic-bg pt-20">
        <section className="section-padding">
          <div className="container-organic">
            <SectionHeader
              title="作品集"
              subtitle="精选UI设计与平面设计作品，展示创意与专业技能"
            />
            <WorksFilter works={works} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
