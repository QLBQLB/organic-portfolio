import Image from "next/image";
import { Button } from "@/components/ui";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 organic-blob opacity-50" />
      <div className="absolute bottom-20 left-0 w-72 h-72 organic-blob opacity-30" />

      <div className="container-organic">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <span className="tag-primary mb-6 inline-block">
              UI/UX & 平面设计师
            </span>
            <h1 className="mb-6">
              <span className="block text-[var(--color-text-primary)]">
                创意设计
              </span>
              <span className="block text-[var(--color-primary)]">
                自然表达
              </span>
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] mb-8 max-w-lg mx-auto lg:mx-0">
              专注于用户体验设计与创意视觉表达，致力于通过设计解决问题并创造价值。
              让每一个像素都有意义，让每一次交互都令人愉悦。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button href="/works" variant="primary" size="lg">
                查看作品集
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                联系我
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 justify-center lg:justify-start">
              <div>
                <div className="text-3xl font-bold text-[var(--color-primary)]">
                  5+
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">
                  年设计经验
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[var(--color-primary)]">
                  50+
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">
                  完成项目
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[var(--color-primary)]">
                  30+
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">
                  满意客户
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background Shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-secondary)]/10 rounded-[60%_40%_30%_70%/60%_30%_70%_40%]" />
              {/* Profile Image Placeholder */}
              <div className="absolute inset-8 rounded-[50%_50%_40%_60%/40%_60%_50%_50%] bg-[var(--color-sand)] flex items-center justify-center overflow-hidden">
                <div className="text-6xl text-[var(--color-text-muted)]">
                  <svg
                    className="w-32 h-32"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <div className="absolute bottom-8 left-0 w-14 h-14 bg-[var(--color-secondary)] rounded-xl flex items-center justify-center text-white shadow-lg">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
