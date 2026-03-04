# Portfolio 项目文档

## 项目概述

这是一个基于 Next.js 16 构建的个人作品集网站，采用 Linear 设计系统风格，展示 UI/UX 设计和平面设计作品。

**项目名称**: organic-portfolio
**版本**: 0.1.0
**框架**: Next.js 16.1.6 (App Router)
**语言**: TypeScript
**样式**: Tailwind CSS v4

---

## 技术栈

### 核心框架
- **Next.js 16.1.6** - React 框架，使用 App Router
- **React 19.2.3** - UI 库
- **TypeScript 5** - 类型安全

### 样式方案
- **Tailwind CSS v4** - 原子化 CSS
- **PostCSS** - CSS 处理器

### 认证与安全
- **jose 6.1.3** - JWT 令牌处理
- **bcryptjs 3.0.3** - 密码加密

---

## 设计系统 (Linear Design System)

### 色彩方案

#### 主色调 - Indigo (Linear 品牌色)
```css
--color-primary: #5E6AD2        /* 主色 */
--color-primary-light: #818CF8  /* 浅色 */
--color-primary-dark: #4F46E5   /* 深色 */
--color-primary-glow: rgba(94, 106, 210, 0.5)     /* 发光 */
--color-primary-subtle: rgba(94, 106, 210, 0.15)  /* 微妙 */
```

#### 辅助色 - Violet
```css
--color-secondary: #8B5CF6
--color-secondary-light: #A78BFA
--color-secondary-dark: #7C3AED
--color-secondary-glow: rgba(139, 92, 246, 0.5)
--color-secondary-subtle: rgba(139, 92, 246, 0.15)
```

#### 强调色 - Cyan
```css
--color-accent: #06B6D4
--color-accent-light: #22D3EE
--color-accent-dark: #0891B2
--color-accent-glow: rgba(6, 182, 212, 0.5)
--color-accent-subtle: rgba(6, 182, 212, 0.15)
```

#### 深空背景色
```css
--color-bg-deep: #050506      /* 最深层背景 */
--color-bg-dark: #08090A      /* 深色背景 */
--color-bg-card: #0D0E10      /* 卡片背景 */
--color-bg-elevated: #12141A  /* 抬升元素背景 */
--color-bg-hover: #181A20     /* 悬停背景 */
```

#### 文字颜色
```css
--color-text-primary: #FAFAFA   /* 主要文字 */
--color-text-secondary: #9CA3AF /* 次要文字 */
--color-text-muted: #6B7280     /* 弱化文字 */
```

#### 边框颜色
```css
--color-border: #1F2125              /* 默认边框 */
--color-border-hover: #2D2F36        /* 悬停边框 */
--color-border-glow: rgba(94, 106, 210, 0.25) /* 发光边框 */
```

### 多层阴影系统

```css
/* 边缘高光层 */
--shadow-border-highlight: 0 0 0 1px rgba(255, 255, 255, 0.08);

/* 柔和扩散层 */
--shadow-soft-diffuse: 0 4px 12px rgba(0, 0, 0, 0.4);

/* 环境暗部层 */
--shadow-ambient-darkness: 0 12px 32px rgba(0, 0, 0, 0.6);

/* 强调发光层 */
--shadow-accent-glow: 0 0 24px rgba(94, 106, 210, 0.15);

/* 组合卡片阴影 */
--shadow-card: var(--shadow-border-highlight),
               var(--shadow-soft-diffuse),
               var(--shadow-ambient-darkness);

/* 卡片悬停阴影 */
--shadow-card-hover: var(--shadow-border-highlight),
                     var(--shadow-soft-diffuse),
                     var(--shadow-ambient-darkness),
                     var(--shadow-accent-glow);
```

### 圆角
```css
--radius-sm: 8px
--radius-md: 16px
--radius-lg: 24px
--radius-xl: 32px
--radius-full: 9999px
```

---

## 项目结构

```
organic-portfolio/
├── public/                      # 静态资源
│   └── images/
│       ├── works/              # 作品集图片 (SVG格式)
│       ├── news/               # 资讯图片
│       └── tips/               # 设计技巧图片
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # 管理后台
│   │   │   ├── articles/      # 文章管理
│   │   │   ├── works/         # 作品管理
│   │   │   ├── login/         # 登录页
│   │   │   └── layout.tsx     # 后台布局
│   │   │
│   │   ├── ai-news/           # AI资讯页面
│   │   │   ├── [slug]/        # 资讯详情
│   │   │   └── page.tsx       # 资讯列表
│   │   │
│   │   ├── design-tips/       # 设计技巧页面
│   │   │   ├── [slug]/        # 技巧详情
│   │   │   └── page.tsx       # 技巧列表
│   │   │
│   │   ├── works/             # 作品集页面
│   │   │   ├── [slug]/        # 作品详情
│   │   │   ├── WorksFilter.tsx # 作品筛选
│   │   │   └── page.tsx       # 作品列表
│   │   │
│   │   ├── api/               # API 路由
│   │   │   ├── auth/          # 认证 API
│   │   │   ├── articles/      # 文章 API
│   │   │   ├── works/         # 作品 API
│   │   │   └── upload/        # 上传 API
│   │   │
│   │   ├── globals.css        # 全局样式
│   │   ├── layout.tsx         # 根布局
│   │   └── page.tsx           # 首页
│   │
│   ├── components/            # 组件
│   │   ├── admin/            # 管理后台组件
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── ArticleForm.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   └── ImageUpload.tsx
│   │   │
│   │   ├── layout/           # 布局组件
│   │   │   ├── Header.tsx     # 头部导航
│   │   │   ├── Footer.tsx     # 页脚
│   │   │   └── index.ts
│   │   │
│   │   ├── sections/         # 页面区块组件
│   │   │   ├── HeroSection.tsx       # 首页英雄区
│   │   │   ├── AboutSection.tsx      # 关于区块
│   │   │   ├── SkillsSection.tsx     # 技能区块
│   │   │   ├── WorksPreviewSection.tsx # 作品预览
│   │   │   └── ContactSection.tsx    # 联系区块
│   │   │
│   │   └── ui/               # 通用 UI 组件
│   │       ├── WorkCard.tsx   # 作品卡片
│   │       ├── ArticleCard.tsx # 文章卡片
│   │       ├── SectionHeader.tsx # 区块标题
│   │       ├── Button.tsx     # 按钮
│   │       └── index.ts
│   │
│   ├── data/                 # 数据文件
│   │   └── works.ts          # 作品数据
│   │
│   ├── hooks/                # 自定义 Hooks
│   │   └── useScrollAnimation.ts
│   │
│   ├── lib/                  # 工具函数
│   │   └── auth.ts          # 认证工具
│   │
│   └── types/                # TypeScript 类型
│       └── index.ts
│
├── .env.local                # 环境变量
├── next.config.ts           # Next.js 配置
├── tailwind.config.ts       # Tailwind 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 项目依赖
```

---

## 页面路由

### 公开页面

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | Hero + 关于 + 技能 + 作品预览 + 联系 |
| `/works` | 作品集 | 作品列表，支持分类筛选 |
| `/works/[slug]` | 作品详情 | 单个作品详情页 |
| `/design-tips` | 设计技巧 | 设计技巧文章列表 |
| `/design-tips/[slug]` | 技巧详情 | 单篇文章详情 |
| `/ai-news` | AI资讯 | AI相关资讯列表 |
| `/ai-news/[slug]` | 资讯详情 | 单条资讯详情 |

### 管理后台

| 路由 | 页面 | 说明 |
|------|------|------|
| `/admin` | 后台首页 | 管理后台入口 |
| `/admin/login` | 登录页 | 管理员登录 |
| `/admin/works` | 作品管理 | 作品列表、编辑、删除 |
| `/admin/works/new` | 新建作品 | 添加新作品 |
| `/admin/works/[id]/edit` | 编辑作品 | 编辑现有作品 |
| `/admin/articles` | 文章管理 | 文章列表、编辑、删除 |
| `/admin/articles/new` | 新建文章 | 添加新文章 |
| `/admin/articles/[id]/edit` | 编辑文章 | 编辑现有文章 |

---

## API 路由

### 认证 API

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/auth/login` | POST | 管理员登录 |
| `/api/auth/logout` | POST | 登出 |
| `/api/auth/verify` | POST | 验证令牌 |

### 作品 API

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/works` | GET | 获取作品列表 |
| `/api/works` | POST | 创建新作品 |
| `/api/works/[id]` | GET | 获取单个作品 |
| `/api/works/[id]` | PUT | 更新作品 |
| `/api/works/[id]` | DELETE | 删除作品 |

### 文章 API

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/articles` | GET | 获取文章列表 |
| `/api/articles` | POST | 创建新文章 |
| `/api/articles/[id]` | GET | 获取单篇文章 |
| `/api/articles/[id]` | PUT | 更新文章 |
| `/api/articles/[id]` | DELETE | 删除文章 |

### 上传 API

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/upload` | POST | 图片上传 |

---

## 开发命令

```bash
# 安装依赖
npm install

# 启动开发服务器 (http://localhost:3000)
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

---

## 环境变量

创建 `.env.local` 文件：

```env
# JWT 密钥
JWT_SECRET=your-secret-key-here

# 管理员密码 (bcrypt 加密后的)
ADMIN_PASSWORD=$2a$10$...
```

---

## 部署

项目部署在腾讯云服务器上：

- **服务器地址**: 82.156.0.65
- **部署目录**: `/www/wwwroot/www.zai.design`
- **域名**: zai.design

### 部署步骤

1. 本地构建：`npm run build`
2. 上传 `.next`、`public`、`package.json` 到服务器
3. 服务器安装依赖：`npm install --production`
4. 重启 PM2 服务：`pm2 restart portfolio`

---

## 作品数据结构

```typescript
interface Work {
  id: string;           // 唯一ID
  slug: string;         // URL友好的标识符
  title: string;        // 作品名称
  category: 'ui' | 'graphic';  // 分类
  categoryLabel: string; // 分类显示名称
  description: string;   // 项目描述
  image: string;        // 主图路径
  images: string[];     // 所有图片
  tags: string[];       // 标签
  client: string;       // 客户名称
  year: string;         // 项目年份
  tools: string[];      // 使用的工具
  challenge: string;    // 项目挑战
  solution: string;     // 解决方案
  result: string;       // 项目成果
}
```

---

## CSS 类名约定

### 容器
- `container-neon` - 主要内容容器

### 卡片
- `glass-card` - 玻璃态卡片

### 按钮
- `btn-neon` - 主按钮样式
- `btn-neon-secondary` - 次要按钮
- `btn-neon-accent` - 强调按钮

### 标签
- `tag-neon` - 标签样式

### 背景
- `neon-bg` - 深空渐变背景
- `grid-bg` - 网格背景动画

### 光效
- `neon-orb` - 动态光斑
- `neon-orb-purple` - 紫色光斑
- `neon-orb-cyan` - 青色光斑
- `neon-orb-pink` - 粉色光斑

### 动画
- `scroll-reveal` - 滚动显示动画
- `stagger-children` - 子元素交错动画

---

## 注意事项

1. **图片格式**: 使用 SVG 格式的占位图，放在 `public/images/` 目录
2. **客户端组件**: 使用 `'use client'` 指令的组件会打包到客户端
3. **API 路由**: API 路由在服务器端运行，可安全使用密钥
4. **认证**: JWT 令牌存储在 httpOnly cookie 中

---

## 更新日志

### 2026-02-10
- ✅ 更新色彩系统为 Linear 深空配色
- ✅ 优化背景光效（多层环境光 + 鼠标聚光灯）
- ✅ 添加首页 Hero 区域作品展示图
- ✅ 将作品图片从 JPG 改为 SVG 格式

### 待完成
- ⏳ 精简动画系统（精确微交互）
- ⏳ 优化卡片阴影（多层阴影公式）
- ⏳ 优化排版与渐变文字
