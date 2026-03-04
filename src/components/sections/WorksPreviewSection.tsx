'use client';

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { works } from "@/data/works";
import { useScrollReveal } from "@/hooks/useScrollAnimation";

interface WorkCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  tags?: string[];
}

// 横向滚动专用的作品卡片
function HorizontalWorkCard({
  title,
  category,
  image,
  slug,
  tags = [],
}: WorkCardProps) {
  return (
    <Link
      href={`/works/${slug}`}
      className="group flex-shrink-0 w-[320px] sm:w-[380px] md:w-[420px] snap-start"
      onDragStart={(e) => e.preventDefault()}
    >
      <article className="h-full glass-card overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-300 rounded-2xl">
        {/* Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-bg-card)] rounded-t-2xl">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 320px, (max-width: 1200px) 380px, 420px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-deep)]/80 via-transparent to-transparent opacity-60" />
        </div>

        {/* Content */}
        <div className="p-5">
          <span className="text-xs font-medium text-[var(--color-primary)] mb-2 inline-block tracking-wide uppercase">
            {category}
          </span>
          <h3 className="text-base font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-1 mb-3">
            {title}
          </h3>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs rounded-md bg-[var(--color-bg-hover)] text-[var(--color-text-muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

export default function WorksPreviewSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Section scroll reveal
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollReveal({ threshold: 0.1 });

  // 使用 requestAnimationFrame 实现平滑滚动
  useEffect(() => {
    let animationFrameId: number;
    const scroll = () => {
      const container = scrollContainerRef.current;
      if (container && !isDragging) {
        // 正常速度：每帧滚动 0.5px，悬浮时：每帧滚动 0.15px
        const scrollSpeed = isHoveringRef.current ? 0.15 : 0.5;
        container.scrollLeft += scrollSpeed;

        // 如果滚动到末尾，重置到开头（实现循环）
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) {
          container.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };
    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [isDragging]);

  // 鼠标悬浮时放慢滚动
  const handleMouseEnter = () => {
    isHoveringRef.current = true;
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    setIsHovering(false);
    setIsDragging(false);
  };

  // 鼠标拖动
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  // 全局鼠标移动和松开事件
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging || !scrollContainerRef.current) return;
      const x = e.pageX - startX;
      scrollContainerRef.current.scrollLeft = scrollLeft - x;
    };

    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isDragging, startX, scrollLeft]);

  // 复制作品数组实现无缝循环效果
  const duplicatedWorks = [...works, ...works, ...works];

  return (
    <section
      ref={sectionRef}
      id="works"
      className={`py-20 md:py-28 relative overflow-hidden scroll-reveal ${sectionVisible ? 'revealed' : ''}`}
    >
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[var(--color-primary-glow)] rounded-full blur-[120px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header - 居中显示 */}
        <div className="flex flex-col items-center mb-10 text-center">
          <span className="text-sm font-medium text-[var(--color-primary)] tracking-wide uppercase mb-2">
            Portfolio
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)]">
            精选作品
          </h2>
        </div>

        {/* Horizontal Scroll Container - 自动滚动 */}
        <div
          ref={scrollContainerRef}
          className={`flex gap-5 overflow-x-auto scrollbar-hide py-2 select-none transition-all duration-300 ${
            isDragging ? 'cursor-grabbing' : isHovering ? 'cursor-grab' : 'cursor-default'
          }`}
          style={{
            overflowX: 'scroll',
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {duplicatedWorks.map((work, index) => (
            <HorizontalWorkCard
              key={`${work.id}-${index}`}
              title={work.title}
              category={work.categoryLabel}
              image={work.image}
              slug={work.slug}
              tags={work.tags}
            />
          ))}
        </div>

        {/* 移动端滚动提示 */}
        <div className="flex lg:hidden items-center justify-center gap-2 mt-6">
          <div className="w-12 h-1 rounded-full bg-[var(--color-primary)]"></div>
          <div className="w-2 h-1 rounded-full bg-[var(--color-border)]"></div>
          <div className="w-2 h-1 rounded-full bg-[var(--color-border)]"></div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
