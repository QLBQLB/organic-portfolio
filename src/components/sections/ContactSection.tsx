"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("消息已发送！我会尽快回复您。");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const socialLinks = [
    { name: "GitHub", color: "var(--color-primary)", glow: "var(--color-primary-glow)" },
    { name: "Dribbble", color: "var(--color-secondary)", glow: "var(--color-secondary-glow)" },
    { name: "LinkedIn", color: "var(--color-accent)", glow: "var(--color-accent-glow)" },
  ];

  return (
    <section id="contact" className="section-padding relative">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--color-secondary-glow)] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="container-neon relative z-10">
        <SectionHeader
          title="联系我"
          subtitle="有项目想法或合作意向？欢迎随时联系"
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div>
            <div className="glass-card p-8 h-full border border-[var(--color-border)]">
              <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                联系方式
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: 'var(--color-primary-glow)',
                      border: '1px solid var(--color-primary)'
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ color: 'var(--color-primary)' }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-primary)]">
                      邮箱
                    </h4>
                    <a
                      href="mailto:hello@example.com"
                      className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      hello@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: 'var(--color-secondary-glow)',
                      border: '1px solid var(--color-secondary)'
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ color: 'var(--color-secondary)' }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-primary)]">
                      所在地
                    </h4>
                    <p className="text-[var(--color-text-secondary)]">
                      中国 · 上海
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: 'var(--color-accent-glow)',
                      border: '1px solid var(--color-accent)'
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ color: 'var(--color-accent)' }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--color-text-primary)]">
                      工作时间
                    </h4>
                    <p className="text-[var(--color-text-secondary)]">
                      周一至周五 9:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
                <h4 className="font-medium text-[var(--color-text-primary)] mb-4">
                  社交媒体
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={social.name}
                      href="#"
                      className="px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105"
                      style={{
                        background: hoveredSocial === index ? social.color : social.glow,
                        border: `1px solid ${social.color}`,
                        color: hoveredSocial === index ? 'white' : social.color,
                        boxShadow: hoveredSocial === index ? `0 0 20px ${social.glow}` : 'none'
                      }}
                      onMouseEnter={() => setHoveredSocial(index)}
                      onMouseLeave={() => setHoveredSocial(null)}
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="glass-card p-8 border border-[var(--color-border)]">
              <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                发送消息
              </h3>
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                    >
                      姓名
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-dark)] text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                      placeholder="您的姓名"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                    >
                      邮箱
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-dark)] text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    主题
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-dark)] text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all"
                    placeholder="项目咨询 / 合作意向 / 其他"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2"
                  >
                    消息内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-dark)] text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all resize-none"
                    placeholder="请描述您的需求或想法..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn-neon w-full"
                >
                  发送消息
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
