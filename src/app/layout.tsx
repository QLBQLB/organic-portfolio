import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import "./globals.css";

// 字体加载优化策略
// 1. Geist Sans - 主要字体，使用 swap 策略防止 FOIT
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // 防止字体加载阻塞渲染
  preload: true, // 预加载字体
});

// 2. Geist Mono - 代码字体，按需加载
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // 延迟加载，减少首屏资源
});

// 3. Playfair Display - 标题字体，使用 swap 并预加载
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | 创意设计师 & 开发者",
    template: "%s | Portfolio"
  },
  description: "专注 UI/UX 设计与创意视觉表达的个人作品集。展示界面设计、平面设计作品，分享设计技巧与 AI 洞察。用代码实现想象，用设计传递价值。",
  keywords: ["作品集", "UI设计", "UX设计", "平面设计", "设计师", "开发者", "portfolio", "web design", "创意设计"],
  authors: [{ name: "Creative Designer" }],
  creator: "Creative Designer & Developer",
  publisher: "Portfolio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://yourdomain.com'), // 替换为实际域名
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://yourdomain.com',
    title: 'Portfolio | 创意设计师 & 开发者',
    description: '专注 UI/UX 设计与创意视觉表达的个人作品集',
    siteName: 'Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfolio | 创意设计师 & 开发者',
    description: '专注 UI/UX 设计与创意视觉表达的个人作品集',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
