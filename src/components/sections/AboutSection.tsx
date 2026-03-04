'use client';

import { useScrollReveal } from "@/hooks/useScrollAnimation";
/* eslint-disable react-hooks/rules-of-hooks */

const experiences = [
  {
    period: "2022 - 至今",
    title: "高级UI/UX设计师",
    company: "创意设计工作室",
    description: "负责多个大型项目的用户体验设计，带领团队完成产品从0到1的设计工作。",
  },
  {
    period: "2020 - 2022",
    title: "UI设计师",
    company: "科技互联网公司",
    description: "参与公司核心产品的界面设计，优化用户体验，提升产品转化率。",
  },
  {
    period: "2019 - 2020",
    title: "平面设计师",
    company: "广告传媒公司",
    description: "负责品牌视觉设计、海报设计、包装设计等平面设计工作。",
  },
];

const education = [
  {
    period: "2015 - 2019",
    degree: "视觉传达设计 · 学士",
    school: "设计艺术学院",
  },
];

export default function AboutSection() {
  const headerRef = useScrollReveal();
  const leftCardRef = useScrollReveal();
  const expRef = useScrollReveal();
  const eduRef = useScrollReveal();

  return (
    <section id="about" className="section-padding relative">
      <div className="container-neon">
        <div
          ref={headerRef.ref}
          className={`text-center mb-16 transition-all duration-1000 ${headerRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">关于我</h2>
          <p className="text-xl text-[var(--color-text-secondary)]">
            热爱设计，追求卓越用户体验
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Bio */}
          <div
            ref={leftCardRef.ref}
            className={`transition-all duration-1000 ${leftCardRef.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="glass-card p-8">
              <h3 className="text-xl mb-6 text-[var(--color-text-primary)]">
                个人简介
              </h3>
              <div className="space-y-4 text-[var(--color-text-secondary)]">
                <p>
                  我是一名拥有5年经验的设计师，专注于UI/UX设计和平面设计领域。
                  我相信好的设计不仅要美观，更要能够解决实际问题，为用户创造价值。
                </p>
                <p>
                  在工作中，我善于理解用户需求，将复杂的业务逻辑转化为简洁易用的界面。
                  我热衷于探索新的设计趋势和技术，并将其应用到实际项目中。
                </p>
                <p>
                  除了设计工作，我还喜欢分享设计心得和AI资讯，希望能帮助更多人了解设计的魅力。
                </p>
              </div>

              {/* Quick Info */}
              <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="text-sm text-[var(--color-text-muted)]">所在地</span>
                    <p className="text-[var(--color-text-primary)] font-medium mt-1">
                      中国 · 上海
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-[var(--color-text-muted)]">邮箱</span>
                    <p className="text-[var(--color-text-primary)] font-medium mt-1">
                      hello@example.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Experience & Education */}
          <div className="space-y-8">
            {/* Experience */}
            <div
              ref={expRef.ref}
              className={`transition-all duration-1000 ${expRef.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            >
              <div className="glass-card p-8">
                <h3 className="text-xl mb-6 text-[var(--color-text-primary)]">
                  工作经历
                </h3>
                <div className="space-y-6">
                  {experiences.map((exp, index) => (
                    <div
                      key={index}
                      className="relative pl-6 border-l-2 border-[var(--color-primary)]/30"
                    >
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-[var(--color-primary)] shadow-[0_0_10px_var(--color-primary-glow)]" />
                      <span className="text-sm text-[var(--color-primary)] font-medium">
                        {exp.period}
                      </span>
                      <h4 className="text-[var(--color-text-primary)] font-semibold mt-1">
                        {exp.title}
                      </h4>
                      <p className="text-sm text-[var(--color-text-muted)]">
                        {exp.company}
                      </p>
                      <p className="text-sm text-[var(--color-text-secondary)] mt-2">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div
              ref={eduRef.ref}
              className={`transition-all duration-1000 delay-200 ${eduRef.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            >
              <div className="glass-card p-8">
                <h3 className="text-xl mb-6 text-[var(--color-text-primary)]">
                  教育背景
                </h3>
                {education.map((edu, index) => (
                  <div key={index}>
                    <span className="text-sm text-[var(--color-primary)] font-medium">
                      {edu.period}
                    </span>
                    <h4 className="text-[var(--color-text-primary)] font-semibold mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {edu.school}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
