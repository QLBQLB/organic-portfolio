import { SectionHeader } from "@/components/ui";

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
  { name: "Figma", icon: "figma" },
  { name: "Photoshop", icon: "ps" },
  { name: "Illustrator", icon: "ai" },
  { name: "Sketch", icon: "sketch" },
  { name: "Framer", icon: "framer" },
  { name: "Notion", icon: "notion" },
];

export default function SkillsSection() {
  return (
    <section className="section-padding bg-[var(--background-alt)]">
      <div className="container-organic">
        <SectionHeader
          title="专业技能"
          subtitle="多年积累的设计技能与工具经验"
        />

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skills.map((skillGroup, index) => (
            <div key={index} className="card-organic p-6">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-6">
                {skillGroup.category}
              </h3>
              <div className="space-y-4">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {skill.name}
                      </span>
                      <span className="text-sm text-[var(--color-text-muted)]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-[var(--color-sand)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-8">
            常用工具
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-5 py-3 bg-white rounded-full border border-[var(--color-sand)] hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-soft)] transition-all"
              >
                <div className="w-6 h-6 rounded bg-[var(--color-cream-dark)] flex items-center justify-center">
                  <span className="text-xs font-bold text-[var(--color-primary)]">
                    {tool.icon.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium text-[var(--color-text-secondary)]">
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
