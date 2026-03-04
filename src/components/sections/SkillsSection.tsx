'use client';

import { SectionHeader } from "@/components/ui";
import { useScrollReveal } from "@/hooks/useScrollAnimation";

const skills = [
  {
    category: "设计工具",
    items: [
      { name: "Figma", level: 95 },
      { name: "Photoshop", level: 90 },
      { name: "Illustrator", level: 85 },
      { name: "After Effects", level: 70 },
    ],
  },
  {
    category: "设计技能",
    items: [
      { name: "UI设计", level: 95 },
      { name: "UX设计", level: 90 },
      { name: "平面设计", level: 85 },
      { name: "品牌设计", level: 80 },
    ],
  },
  {
    category: "其他技能",
    items: [
      { name: "HTML/CSS", level: 85 },
      { name: "原型设计", level: 90 },
      { name: "用户研究", level: 80 },
      { name: "设计系统", level: 85 },
    ],
  },
];

const tools = [
  { name: "Figma", icon: "figma", color: "var(--color-primary)" },
  { name: "Photoshop", icon: "ps", color: "var(--color-secondary)" },
  { name: "Illustrator", icon: "ai", color: "var(--color-accent)" },
  { name: "Sketch", icon: "sketch", color: "var(--color-primary)" },
  { name: "Framer", icon: "framer", color: "var(--color-secondary)" },
  { name: "Notion", icon: "notion", color: "var(--color-accent)" },
];

export default function SkillsSection() {
  const headerRef = useScrollReveal();

  return (
    <section className="section-padding relative">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      <div className="container-neon relative z-10">
        <div
          ref={headerRef.ref}
          className={`transition-all duration-1000 ${
            headerRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <SectionHeader
            title="专业技能"
            subtitle="多年积累的设计技能与工具经验"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 stagger-children">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className="glass-card p-6 scroll-reveal"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6 flex items-center gap-2">
                <span
                  className="w-1 h-6 rounded-full"
                  style={{
                    background: index === 0
                      ? 'linear-gradient(to bottom, var(--color-primary), var(--color-primary-dark))'
                      : index === 1
                      ? 'linear-gradient(to bottom, var(--color-secondary), var(--color-secondary-dark))'
                      : 'linear-gradient(to bottom, var(--color-accent), var(--color-accent-dark))',
                    boxShadow: index === 0
                      ? '0 0 10px var(--color-primary-glow)'
                      : index === 1
                      ? '0 0 10px var(--color-secondary-glow)'
                      : '0 0 10px var(--color-accent-glow)'
                  }}
                />
                {skillGroup.category}
              </h3>
              <div className="space-y-4">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {skill.name}
                      </span>
                      <span className="text-sm font-semibold" style={{ color: index === 0 ? 'var(--color-primary)' : index === 1 ? 'var(--color-secondary)' : 'var(--color-accent)' }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-[var(--color-bg-dark)] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                        style={{
                          width: `${skill.level}%`,
                          background: index === 0
                            ? 'linear-gradient(90deg, var(--color-primary), var(--color-primary-light))'
                            : index === 1
                            ? 'linear-gradient(90deg, var(--color-secondary), var(--color-secondary-light))'
                            : 'linear-gradient(90deg, var(--color-accent), var(--color-accent-light))',
                          boxShadow: index === 0
                            ? '0 0 10px var(--color-primary-glow)'
                            : index === 1
                            ? '0 0 10px var(--color-secondary-glow)'
                            : '0 0 10px var(--color-accent-glow)'
                        }}
                      >
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="text-center scroll-reveal">
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-8">
            常用工具
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-5 py-3 glass-card rounded-full hover:scale-105 transition-all cursor-pointer group"
                style={{
                  borderColor: 'var(--color-border)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = tool.color;
                  e.currentTarget.style.boxShadow = `0 0 20px ${tool.color === 'var(--color-primary)' ? 'var(--color-primary-glow)' : tool.color === 'var(--color-secondary)' ? 'var(--color-secondary-glow)' : 'var(--color-accent-glow)'}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: tool.color,
                    boxShadow: `0 0 10px ${tool.color === 'var(--color-primary)' ? 'var(--color-primary-glow)' : tool.color === 'var(--color-secondary)' ? 'var(--color-secondary-glow)' : 'var(--color-accent-glow)'}`
                  }}
                >
                  <span className="text-xs font-bold text-white">
                    {tool.icon.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
