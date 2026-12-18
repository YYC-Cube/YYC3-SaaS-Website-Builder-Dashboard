/**
 * file: catalog.ts
 * description: 仪表盘领域类型、选项目录、图标组件与国际化词条键映射
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [data],[catalog],[domain]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 集中维护行业、模板、配色、页面、功能与统计卡片的数据定义和本地化键映射。
 *
 * details:
 * - 选项 ID 保持英文稳定值，展示文案通过 *_MESSAGE_KEYS 关联 i18n 词条
 * - 图标保存 lucide 组件引用，由视图层渲染，便于纯数据复用与测试
 *
 * dependencies: lucide-react
 * exports: 类型、消息键映射、industries/colorThemes/pages/features/templates、PREVIEW_FEATURE_KEYS、STAT_ITEMS
 * notes: 修改选项时须同步更新 zh-CN.ts / en-US.ts 与对应测试。
 */

import {
  Stethoscope,
  Leaf,
  GraduationCap,
  Building2,
  Home,
  UtensilsCrossed,
  Info,
  Layers,
  BookOpen,
  Image,
  Phone,
  MessageCircle,
  Calendar,
  CreditCard,
  MessagesSquare,
  Bot,
  BarChart2,
  Zap,
  Check,
  Star,
  Globe,
  DollarSign,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

export type IconType = typeof Stethoscope;

export type Industry = 'Doctor' | 'Homeopathy' | 'School' | 'Hotel' | 'Real Estate' | 'Restaurant';
export type ColorTheme = 'Blue' | 'Green' | 'Black Gold' | 'Purple' | 'Custom';
export type Page = 'Home' | 'About' | 'Services' | 'Blog' | 'Gallery' | 'Contact';
export type Feature =
  | 'WhatsApp Integration'
  | 'Appointment Booking'
  | 'Payment Gateway'
  | 'Live Chat'
  | 'Chatbot'
  | 'SEO'
  | 'AEO';
export type PreviewMode = 'desktop' | 'mobile';
export type SidebarSection = 'industry' | 'template' | 'color' | 'pages' | 'features';
export type ProposalIntent = 'preview' | 'print' | 'email';

// ─── Message key maps ────────────────────────────────────────────────────────

export const INDUSTRY_MESSAGE_KEYS: Record<Industry, string> = {
  Doctor: 'industries.doctor',
  Homeopathy: 'industries.homeopathy',
  School: 'industries.school',
  Hotel: 'industries.hotel',
  'Real Estate': 'industries.realEstate',
  Restaurant: 'industries.restaurant',
};

export const INDUSTRY_CONTENT_MESSAGE_KEYS: Record<Industry, { headline: string; sub: string }> = {
  Doctor: { headline: 'industryContent.doctor.headline', sub: 'industryContent.doctor.sub' },
  Homeopathy: { headline: 'industryContent.homeopathy.headline', sub: 'industryContent.homeopathy.sub' },
  School: { headline: 'industryContent.school.headline', sub: 'industryContent.school.sub' },
  Hotel: { headline: 'industryContent.hotel.headline', sub: 'industryContent.hotel.sub' },
  'Real Estate': { headline: 'industryContent.realEstate.headline', sub: 'industryContent.realEstate.sub' },
  Restaurant: { headline: 'industryContent.restaurant.headline', sub: 'industryContent.restaurant.sub' },
};

export const INDUSTRY_SLUGS: Record<Industry, string> = {
  Doctor: 'doctor',
  Homeopathy: 'homeopathy',
  School: 'school',
  Hotel: 'hotel',
  'Real Estate': 'realestate',
  Restaurant: 'restaurant',
};

export const INDUSTRY_HERO_IMAGES: Record<Industry, string> = {
  Doctor: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&h=400&fit=crop&auto=format',
  Homeopathy: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=800&h=400&fit=crop&auto=format',
  School: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=400&fit=crop&auto=format',
  Hotel: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&auto=format',
  'Real Estate': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=400&fit=crop&auto=format',
  Restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop&auto=format',
};

export const COLOR_THEME_MESSAGE_KEYS: Record<ColorTheme, string> = {
  Blue: 'colorThemes.blue',
  Green: 'colorThemes.green',
  'Black Gold': 'colorThemes.blackGold',
  Purple: 'colorThemes.purple',
  Custom: 'colorThemes.custom',
};

export const PAGE_MESSAGE_KEYS: Record<Page, string> = {
  Home: 'pages.home',
  About: 'pages.about',
  Services: 'pages.services',
  Blog: 'pages.blog',
  Gallery: 'pages.gallery',
  Contact: 'pages.contact',
};

export const FEATURE_MESSAGE_KEYS: Record<Feature, string> = {
  'WhatsApp Integration': 'features.whatsapp',
  'Appointment Booking': 'features.appointment',
  'Payment Gateway': 'features.payment',
  'Live Chat': 'features.liveChat',
  Chatbot: 'features.chatbot',
  SEO: 'features.seo',
  AEO: 'features.aeo',
};

export const SECTION_MESSAGE_KEYS: Record<SidebarSection, string> = {
  industry: 'sidebar.industry',
  template: 'sidebar.template',
  color: 'sidebar.colorTheme',
  pages: 'sidebar.pages',
  features: 'sidebar.features',
};

export const PHASE_MESSAGE_KEYS = {
  design: 'timeline.design',
  development: 'timeline.development',
  contentSeo: 'timeline.contentSeo',
  testing: 'timeline.testing',
} as const;

export const PHASE_COLORS = {
  design: '#6366F1',
  development: '#10B981',
  contentSeo: '#F59E0B',
  testing: '#EC4899',
} as const;

// ─── Option catalogs ─────────────────────────────────────────────────────────

export const industries: { id: Industry; icon: IconType; color: string }[] = [
  { id: 'Doctor', icon: Stethoscope, color: '#3B82F6' },
  { id: 'Homeopathy', icon: Leaf, color: '#10B981' },
  { id: 'School', icon: GraduationCap, color: '#F59E0B' },
  { id: 'Hotel', icon: Building2, color: '#8B5CF6' },
  { id: 'Real Estate', icon: Home, color: '#EF4444' },
  { id: 'Restaurant', icon: UtensilsCrossed, color: '#F97316' },
];

export const colorThemes: { id: ColorTheme; primary: string; secondary: string }[] = [
  { id: 'Blue', primary: '#3B82F6', secondary: '#1D4ED8' },
  { id: 'Green', primary: '#10B981', secondary: '#047857' },
  { id: 'Black Gold', primary: '#D97706', secondary: '#1C1917' },
  { id: 'Purple', primary: '#8B5CF6', secondary: '#5B21B6' },
  { id: 'Custom', primary: '#6366F1', secondary: '#4F46E5' },
];

export const pages: { id: Page; icon: IconType }[] = [
  { id: 'Home', icon: Home },
  { id: 'About', icon: Info },
  { id: 'Services', icon: Layers },
  { id: 'Blog', icon: BookOpen },
  { id: 'Gallery', icon: Image },
  { id: 'Contact', icon: Phone },
];

export const features: { id: Feature; icon: IconType }[] = [
  { id: 'WhatsApp Integration', icon: MessageCircle },
  { id: 'Appointment Booking', icon: Calendar },
  { id: 'Payment Gateway', icon: CreditCard },
  { id: 'Live Chat', icon: MessagesSquare },
  { id: 'Chatbot', icon: Bot },
  { id: 'SEO', icon: BarChart2 },
  { id: 'AEO', icon: Zap },
];

export const templates: {
  id: number;
  name: string;
  industry: Industry;
  accent: string;
  preview: [string, string, string];
}[] = [
  { id: 1, name: 'Clarity', industry: 'Doctor', accent: '#3B82F6', preview: ['#EFF6FF', '#DBEAFE', '#93C5FD'] },
  { id: 2, name: 'Vitalis', industry: 'Homeopathy', accent: '#10B981', preview: ['#ECFDF5', '#D1FAE5', '#6EE7B7'] },
  { id: 3, name: 'Scholar', industry: 'School', accent: '#F59E0B', preview: ['#FFFBEB', '#FEF3C7', '#FCD34D'] },
  { id: 4, name: 'Prestige', industry: 'Hotel', accent: '#8B5CF6', preview: ['#F5F3FF', '#EDE9FE', '#C4B5FD'] },
  { id: 5, name: 'Luxe', industry: 'Real Estate', accent: '#EF4444', preview: ['#FFF1F2', '#FFE4E6', '#FCA5A5'] },
  { id: 6, name: 'Saveur', industry: 'Restaurant', accent: '#F97316', preview: ['#FFF7ED', '#FFEDD5', '#FDBA74'] },
];

export const PREVIEW_FEATURE_KEYS = [
  'preview.featureSupport',
  'preview.featureExperts',
  'preview.featureRated',
] as const;

export const STAT_ITEMS: {
  labelKey: string;
  valueKey: string;
  icon: IconType;
  color: string;
}[] = [
  { labelKey: 'stats.projectsDone', valueKey: 'stats.projectsValue', icon: Check, color: '#10B981' },
  { labelKey: 'stats.avgRating', valueKey: 'stats.ratingValue', icon: Star, color: '#F59E0B' },
  { labelKey: 'stats.clients', valueKey: 'stats.clientsValue', icon: Globe, color: '#6366F1' },
  { labelKey: 'stats.thisMonth', valueKey: 'stats.monthValue', icon: DollarSign, color: '#EC4899' },
];

export const TIER_ITEMS: { id: 'starter' | 'pro' | 'enterprise'; labelKey: string; price: string }[] = [
  { id: 'starter', labelKey: 'pricing.tierStarter', price: '₹15k' },
  { id: 'pro', labelKey: 'pricing.tierPro', price: '₹35k' },
  { id: 'enterprise', labelKey: 'pricing.tierEnterprise', price: '₹75k+' },
];
