'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden neon-bg"
    >
      {/* Mouse Spotlight Effect */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(
            500px circle at ${mousePos.x}% ${mousePos.y}%;
            var(--color-primary-subtle) 0%,
            var(--color-secondary-subtle) 25%,
            transparent 50%
          )`,
        }}
      />

      {/* Enhanced Floating Gradient Orbs */}
      <div className="neon-orb neon-orb-purple w-[500px] h-[500px] -top-40 -left-40" />
      <div className="neon-orb neon-orb-cyan w-[400px] h-[400px] -bottom-20 -right-20" />
      <div className="neon-orb neon-orb-pink w-[300px] h-[300px] top-1/3 left-1/4" />

      <div className="container-neon relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Tag */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 scroll-reveal"
              style={{
                background: 'var(--color-primary-subtle)',
                border: '1px solid var(--color-border-glow)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse"></span>
              <span className="text-[var(--color-primary)] font-medium">UI/UX 设计师</span>
            </div>

            {/* Main Heading */}
            <h1
              className="mb-6 scroll-reveal"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                transform: `translateY(${scrollY * 0.3}px)`,
                opacity: 1 - scrollY / 700,
              }}
            >
              创意设计
              <span className="text-[var(--color-secondary)] mx-2">
                ×
              </span>
              技术融合
            </h1>

            {/* Description */}
            <p
              className="text-base md:text-lg text-[var(--color-text-secondary)] mb-10 max-w-2xl leading-relaxed scroll-reveal"
              style={{
                transform: `translateY(${scrollY * 0.2}px)`,
                opacity: 1 - scrollY / 500,
              }}
            >
              专注于用户体验设计与创意视觉表达，用代码实现想象，用设计传递价值。
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center scroll-reveal"
              style={{ transform: `translateY(${scrollY * 0.15}px)`, opacity: 1 - scrollY / 400 }}
            >
              <a href="#works" className="btn-neon">
                查看作品集
              </a>
              <a href="#contact" className="btn-neon btn-neon-secondary">
                联系我
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-10 mt-12 stagger-children">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold" style={{
                  color: 'var(--color-primary)',
                  textShadow: '0 0 30px var(--color-primary-glow)'
                }}>5+</div>
                <div className="text-[var(--color-text-muted)] mt-1 text-sm">年经验</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold" style={{
                  color: 'var(--color-secondary)',
                  textShadow: '0 0 30px var(--color-secondary-glow)'
                }}>50+</div>
                <div className="text-[var(--color-text-muted)] mt-1 text-sm">项目</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold" style={{
                  color: 'var(--color-accent)',
                  textShadow: '0 0 30px var(--color-accent-glow)'
                }}>30+</div>
                <div className="text-[var(--color-text-muted)] mt-1 text-sm">满意客户</div>
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-lg aspect-square scroll-reveal"
              style={{
                transform: `translateY(${scrollY * 0.2}px)`,
                opacity: 1 - scrollY / 500,
              }}
            >
              {/* Glow background */}
              <div className="absolute inset-0 bg-[var(--color-primary-glow)] rounded-3xl blur-3xl opacity-20" />

              {/* Image container with glass effect */}
              <div className="relative h-full w-full rounded-2xl overflow-hidden border border-[var(--color-border)] glass-card">
                <Image
                  src="/images/works/dashboard.svg"
                  alt="作品预览"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority // 首屏图片优先加载
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20 pointer-events-none" />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                <span className="text-3xl">🎨</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] flex items-center justify-center shadow-lg animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
                <span className="text-2xl">💻</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)]"
        style={{ opacity: 1 - scrollY / 300 }}
      >
        <span className="text-sm">向下滚动</span>
        <div className="w-6 h-10 rounded-full border-2 border-[var(--color-text-muted)] flex justify-center pt-2">
          <div className="w-1 h-2 bg-[var(--color-text-muted)] rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
