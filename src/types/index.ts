// ===== 作品类型 =====
export type WorkCategory = "ui" | "graphic";
export type Tool = string; // 可以扩展为更具体的工具类型

export interface Work {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  description: string;
  image: string;
  images: string[];
  tags: string[];
  client?: string;
  year: string;
  tools: Tool[];
  challenge?: string;
  solution?: string;
  result?: string;
}

// ===== 文章类型 =====
export type ArticleCategory = "design-tips" | "ai-news";

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: ArticleCategory;
  image: string;
  readTime: string;
  author: string;
}

export interface ArticlesData {
  designTips: Article[];
  aiNews: Article[];
}

// ===== API 响应类型 =====
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}

// ===== 表单类型 =====
export interface FormState<T> {
  data: T;
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
  isDirty: boolean;
}

export interface FormFieldProps<T> {
  name: keyof T;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: "text" | "email" | "textarea" | "url";
  placeholder?: string;
}

// ===== 组件 Props 类型 =====
export interface BaseCardProps {
  className?: string;
  children: React.ReactNode;
}

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

// ===== 加载状态类型 =====
export type LoadingState = "idle" | "loading" | "success" | "error";

export interface LoadingProps {
  state: LoadingState;
  error?: string;
  onRetry?: () => void;
}

// ===== 导航类型 =====
export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

// ===== 统计数据类型 =====
export interface Stats {
  works: number;
  designTips: number;
  aiNews: number;
}

// ===== 分页类型 =====
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// ===== 动画类型 =====
export interface AnimationProps {
  delay?: number;
  duration?: number;
  easing?: string;
}

// ===== 联系表单类型 =====
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// ===== 筛选类型 =====
export interface FilterOptions {
  category?: WorkCategory | "all";
  search?: string;
  sortBy?: "date" | "name";
  sortOrder?: "asc" | "desc";
}
