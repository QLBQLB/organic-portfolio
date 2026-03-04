import type { Work } from "@/types";

// Works data directly imported to avoid fs module issues in client components
const worksData: Work[] = [
  {
    id: "1",
    slug: "agentsy-ai-productivity",
    title: "AI Powered Productivity Platform",
    category: "ui",
    categoryLabel: "UI设计",
    description: "Agentsy.ai 是一个AI驱动的生产力平台，重新想象工作流程的智能化体验。",
    image: "/images/works/agentsy-ai.jpg",
    images: ["/images/works/agentsy-ai.jpg"],
    tags: ["AI", "SaaS", "生产力"],
    client: "Decojent Websites",
    year: "2024",
    tools: ["Figma", "React", "Tailwind"],
    challenge: "设计一个直观的AI工作流管理界面",
    solution: "采用模块化卡片设计，清晰展示AI代理的工作状态",
    result: "用户工作效率提升40%"
  },
  {
    id: "2",
    slug: "ai-agent-workflow",
    title: "AI Agent Workflow Tool",
    category: "ui",
    categoryLabel: "UI设计",
    description: "一个可视化的AI代理工作流设计工具，帮助用户创建和自动化AI任务。",
    image: "/images/works/ai-agent-workflow.png",
    images: ["/images/works/ai-agent-workflow.png"],
    tags: ["AI工具", "工作流", "可视化"],
    client: "Yasin Arafat",
    year: "2024",
    tools: ["Figma", "Illustrator"],
    challenge: "简化复杂的AI工作流配置",
    solution: "拖拽式节点编辑器，直观的连接线设计",
    result: "配置时间缩短60%"
  },
  {
    id: "3",
    slug: "ai-event-landing",
    title: "AI Event Landing Page",
    category: "ui",
    categoryLabel: "UI设计",
    description: "为AI主题活动设计的落地页，采用现代简洁的设计风格。",
    image: "/images/works/ai-event-landing.png",
    images: ["/images/works/ai-event-landing.png"],
    tags: ["Landing Page", "AI", "活动"],
    client: "Dstudio Agency",
    year: "2024",
    tools: ["Figma", "Webflow"],
    challenge: "在有限的页面内传达活动核心价值",
    solution: "动态视觉元素 + 清晰的层次结构",
    result: "注册转化率达到35%"
  },
  {
    id: "4",
    slug: "keyword-explorer",
    title: "Keyword Explorer Landing Page",
    category: "ui",
    categoryLabel: "UI设计",
    description: "关键词研究工具的落地页设计，强调数据可视化和易用性。",
    image: "/images/works/keyword-explorer.png",
    images: ["/images/works/keyword-explorer.png"],
    tags: ["SEO工具", "数据可视化", "SaaS"],
    client: "Omer Erdogan",
    year: "2024",
    tools: ["Figma", "D3.js"],
    challenge: "将复杂的数据以简单直观的方式呈现",
    solution: "交互式图表和渐变色彩系统",
    result: "页面停留时间增加80%"
  },
  {
    id: "5",
    slug: "customer-profile-dashboard",
    title: "Customer Profile Dashboard",
    category: "ui",
    categoryLabel: "UI设计",
    description: "客户资料管理仪表盘设计，提供全面的用户数据视图。",
    image: "/images/works/customer-profile.png",
    images: ["/images/works/customer-profile.png"],
    tags: ["仪表盘", "CRM", "数据管理"],
    client: "Internal Project",
    year: "2024",
    tools: ["Figma", "Sketch"],
    challenge: "整合多维度客户数据",
    solution: "模块化信息卡片，支持自定义排序",
    result: "数据查询效率提升50%"
  },
  {
    id: "6",
    slug: "leafcare-mental-health",
    title: "Leafcare Mental Health App",
    category: "ui",
    categoryLabel: "UI设计",
    description: "心理健康应用设计，包含7天挑战活动和正念冥想功能。",
    image: "/images/works/leafcare-app.png",
    images: ["/images/works/leafcare-app.png", "/images/works/leafcare-website.png"],
    tags: ["健康", "移动应用", "正念"],
    client: "Leafcare",
    year: "2024",
    tools: ["Figma", "Principle"],
    challenge: "创造温和治愈的视觉体验",
    solution: "柔和色调 + 圆润的设计语言",
    result: "用户留存率提升45%"
  },
  {
    id: "7",
    slug: "mindguide-health-services",
    title: "MindGuide Mental Health Services",
    category: "ui",
    categoryLabel: "UI设计",
    description: "心理健康服务平台网站设计，提供专业的心理健康资源和咨询。",
    image: "/images/works/mindguide-website.png",
    images: ["/images/works/mindguide-website.png"],
    tags: ["医疗", "Web设计", "服务"],
    client: "MindGuide",
    year: "2024",
    tools: ["Figma", "Webflow"],
    challenge: "建立信任感和专业形象",
    solution: "温暖的配色 + 清晰的服务导航",
    result: "咨询预约量提升60%"
  },
  {
    id: "8",
    slug: "integration-webapp",
    title: "Integration Web Application",
    category: "ui",
    categoryLabel: "UI设计",
    description: "第三方服务集成应用的界面设计，简化API连接流程。",
    image: "/images/works/integration-webapp.png",
    images: ["/images/works/integration-webapp.png"],
    tags: ["B端", "集成", "API"],
    client: "Dstudio Agency",
    year: "2024",
    tools: ["Figma"],
    challenge: "让复杂的API配置变得简单",
    solution: "分步向导 + 可视化流程图",
    result: "配置完成率提升70%"
  },
  {
    id: "9",
    slug: "example-service-media",
    title: "Service Media Showcase",
    category: "graphic",
    categoryLabel: "平面设计",
    description: "服务媒体展示页面设计，突出品牌服务和价值主张。",
    image: "/images/works/example-service.png",
    images: ["/images/works/example-service.png"],
    tags: ["品牌展示", "Web设计", "服务"],
    client: "Showcase Project",
    year: "2024",
    tools: ["Figma", "Photoshop"],
    challenge: "平衡视觉冲击力与信息传达",
    solution: "大图背景 + 简洁文字排版",
    result: "用户点击率提升25%"
  }
];

export type { Work };
export const works: Work[] = worksData;

export function getWorkBySlug(slug: string): Work | undefined {
  return worksData.find((work) => work.slug === slug);
}

export function getWorksByCategory(category: "ui" | "graphic"): Work[] {
  return worksData.filter((work) => work.category === category);
}
