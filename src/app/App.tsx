/**
 * file: App.tsx
 * description: YYC³ SaaS 智能建站工作台主界面 — 行业/模板/配色/页面/功能配置、实时预览与报价方案
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [dashboard],[website-builder],[i18n],[ui]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染顶栏、侧边配置栏、实时预览区、项目时间线、套餐报价与统计卡片。
 *
 * details:
 * - 全部界面文案接入 @yyc3/i18n-core（默认 zh-CN / 可切换 en）
 * - 报价、工期与阶段拆分复用 src/app/lib/pricing.ts 纯函数
 * - 品牌图标统一使用 public/yyc3-icons/web/favicon-64.png
 *
 * dependencies: react, lucide-react, ./context/I18nContext, ./lib/pricing
 * exports: default App
 * notes: 演示数据仅存在于前端内存，不发起任何上传或持久化请求。
 */

import { useState, useRef, type ReactNode } from 'react';
import {
  Search, Bell, ChevronDown, ChevronRight, Monitor, Smartphone,
  FileText, Download, Send, Rocket, Check, Globe,
  MessageCircle, Calendar, CreditCard, MessagesSquare, Bot,
  BarChart2, Zap, Stethoscope, Leaf, GraduationCap, Building2,
  Home, UtensilsCrossed, Star, Clock, DollarSign, Layers,
  LayoutGrid, BookOpen, Image, Phone,
  Info, Settings, ChevronUp, Languages,
} from 'lucide-react';
import { useI18n } from './context/I18nContext';
import {
  FEATURE_PRICING,
  calculateQuote,
  formatINR,
  formatINRCompact,
} from './lib/pricing';

// ─── Types ───────────────────────────────────────────────────────────────────

type Industry = 'Doctor' | 'Homeopathy' | 'School' | 'Hotel' | 'Real Estate' | 'Restaurant';
type ColorTheme = 'Blue' | 'Green' | 'Black Gold' | 'Purple' | 'Custom';
type Page = 'Home' | 'About' | 'Services' | 'Blog' | 'Gallery' | 'Contact';
type Feature =
  | 'WhatsApp Integration'
  | 'Appointment Booking'
  | 'Payment Gateway'
  | 'Live Chat'
  | 'Chatbot'
  | 'SEO'
  | 'AEO';
type PreviewMode = 'desktop' | 'mobile';
type SidebarSection = 'industry' | 'template' | 'color' | 'pages' | 'features';

// ─── Message key maps ────────────────────────────────────────────────────────

const INDUSTRY_MESSAGE_KEYS: Record<Industry, string> = {
  Doctor: 'industries.doctor',
  Homeopathy: 'industries.homeopathy',
  School: 'industries.school',
  Hotel: 'industries.hotel',
  'Real Estate': 'industries.realEstate',
  Restaurant: 'industries.restaurant',
};

const INDUSTRY_CONTENT_MESSAGE_KEYS: Record<Industry, { headline: string; sub: string }> = {
  Doctor: { headline: 'industryContent.doctor.headline', sub: 'industryContent.doctor.sub' },
  Homeopathy: { headline: 'industryContent.homeopathy.headline', sub: 'industryContent.homeopathy.sub' },
  School: { headline: 'industryContent.school.headline', sub: 'industryContent.school.sub' },
  Hotel: { headline: 'industryContent.hotel.headline', sub: 'industryContent.hotel.sub' },
  'Real Estate': { headline: 'industryContent.realEstate.headline', sub: 'industryContent.realEstate.sub' },
  Restaurant: { headline: 'industryContent.restaurant.headline', sub: 'industryContent.restaurant.sub' },
};

const INDUSTRY_SLUGS: Record<Industry, string> = {
  Doctor: 'doctor',
  Homeopathy: 'homeopathy',
  School: 'school',
  Hotel: 'hotel',
  'Real Estate': 'realestate',
  Restaurant: 'restaurant',
};

const COLOR_THEME_MESSAGE_KEYS: Record<ColorTheme, string> = {
  Blue: 'colorThemes.blue',
  Green: 'colorThemes.green',
  'Black Gold': 'colorThemes.blackGold',
  Purple: 'colorThemes.purple',
  Custom: 'colorThemes.custom',
};

const PAGE_MESSAGE_KEYS: Record<Page, string> = {
  Home: 'pages.home',
  About: 'pages.about',
  Services: 'pages.services',
  Blog: 'pages.blog',
  Gallery: 'pages.gallery',
  Contact: 'pages.contact',
};

const FEATURE_MESSAGE_KEYS: Record<Feature, string> = {
  'WhatsApp Integration': 'features.whatsapp',
  'Appointment Booking': 'features.appointment',
  'Payment Gateway': 'features.payment',
  'Live Chat': 'features.liveChat',
  Chatbot: 'features.chatbot',
  SEO: 'features.seo',
  AEO: 'features.aeo',
};

const SECTION_MESSAGE_KEYS: Record<SidebarSection, string> = {
  industry: 'sidebar.industry',
  template: 'sidebar.template',
  color: 'sidebar.colorTheme',
  pages: 'sidebar.pages',
  features: 'sidebar.features',
};

const PHASE_MESSAGE_KEYS = {
  design: 'timeline.design',
  development: 'timeline.development',
  contentSeo: 'timeline.contentSeo',
  testing: 'timeline.testing',
} as const;

const PHASE_COLORS = {
  design: '#6366F1',
  development: '#10B981',
  contentSeo: '#F59E0B',
  testing: '#EC4899',
} as const;

// ─── Data ────────────────────────────────────────────────────────────────────

const industries: { id: Industry; icon: ReactNode; color: string }[] = [
  { id: 'Doctor', icon: <Stethoscope size={15} />, color: '#3B82F6' },
  { id: 'Homeopathy', icon: <Leaf size={15} />, color: '#10B981' },
  { id: 'School', icon: <GraduationCap size={15} />, color: '#F59E0B' },
  { id: 'Hotel', icon: <Building2 size={15} />, color: '#8B5CF6' },
  { id: 'Real Estate', icon: <Home size={15} />, color: '#EF4444' },
  { id: 'Restaurant', icon: <UtensilsCrossed size={15} />, color: '#F97316' },
];

const colorThemes: { id: ColorTheme; primary: string; secondary: string }[] = [
  { id: 'Blue', primary: '#3B82F6', secondary: '#1D4ED8' },
  { id: 'Green', primary: '#10B981', secondary: '#047857' },
  { id: 'Black Gold', primary: '#D97706', secondary: '#1C1917' },
  { id: 'Purple', primary: '#8B5CF6', secondary: '#5B21B6' },
  { id: 'Custom', primary: '#6366F1', secondary: '#4F46E5' },
];

const pages: { id: Page; icon: ReactNode }[] = [
  { id: 'Home', icon: <Home size={13} /> },
  { id: 'About', icon: <Info size={13} /> },
  { id: 'Services', icon: <Layers size={13} /> },
  { id: 'Blog', icon: <BookOpen size={13} /> },
  { id: 'Gallery', icon: <Image size={13} /> },
  { id: 'Contact', icon: <Phone size={13} /> },
];

const features: { id: Feature; icon: ReactNode }[] = [
  { id: 'WhatsApp Integration', icon: <MessageCircle size={14} /> },
  { id: 'Appointment Booking', icon: <Calendar size={14} /> },
  { id: 'Payment Gateway', icon: <CreditCard size={14} /> },
  { id: 'Live Chat', icon: <MessagesSquare size={14} /> },
  { id: 'Chatbot', icon: <Bot size={14} /> },
  { id: 'SEO', icon: <BarChart2 size={14} /> },
  { id: 'AEO', icon: <Zap size={14} /> },
];

const templates = [
  { id: 1, name: 'Clarity', industry: 'Doctor', accent: '#3B82F6', preview: ['#EFF6FF', '#DBEAFE', '#93C5FD'] },
  { id: 2, name: 'Vitalis', industry: 'Homeopathy', accent: '#10B981', preview: ['#ECFDF5', '#D1FAE5', '#6EE7B7'] },
  { id: 3, name: 'Scholar', industry: 'School', accent: '#F59E0B', preview: ['#FFFBEB', '#FEF3C7', '#FCD34D'] },
  { id: 4, name: 'Prestige', industry: 'Hotel', accent: '#8B5CF6', preview: ['#F5F3FF', '#EDE9FE', '#C4B5FD'] },
  { id: 5, name: 'Luxe', industry: 'Real Estate', accent: '#EF4444', preview: ['#FFF1F2', '#FFE4E6', '#FCA5A5'] },
  { id: 6, name: 'Saveur', industry: 'Restaurant', accent: '#F97316', preview: ['#FFF7ED', '#FFEDD5', '#FDBA74'] },
];

/** 基于 Vite base 安全拼接 public 资源路径（支持 FIGMA_PUBLIC_URL 子路径部署） */
function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}

// ─── Subcomponents ────────────────────────────────────────────────────────────

function SectionHeader({
  label,
  open,
  onClick,
}: {
  label: string;
  open: boolean;
  onClick: () => void;
}) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-label={
        open
          ? t('a11y.collapseSection', { name: label })
          : t('a11y.expandSection', { name: label })
      }
      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left group hover:bg-white/5 transition-colors"
    >
      <span className="text-[11px] font-semibold tracking-widest uppercase text-[#6B7094] group-hover:text-[#9DA3C0] transition-colors">
        {label}
      </span>
      {open ? (
        <ChevronUp size={13} className="text-[#6B7094]" aria-hidden="true" />
      ) : (
        <ChevronDown size={13} className="text-[#6B7094]" aria-hidden="true" />
      )}
    </button>
  );
}

function TemplateThumbnail({
  t: template,
  selected,
  industryLabel,
}: {
  t: (typeof templates)[number];
  selected: boolean;
  industryLabel: string;
}) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 group ${
        selected ? 'ring-2 ring-offset-2 ring-offset-[#0A0C13]' : 'ring-1 ring-white/10 hover:ring-white/20'
      }`}
      style={selected ? { boxShadow: `0 0 0 2px ${template.accent}` } : undefined}
    >
      {selected && (
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: template.accent }}
        />
      )}
      {/* Mini website mockup */}
      <div className="aspect-[4/3] flex flex-col bg-white/5 p-1 gap-[2px]">
        {/* Nav bar */}
        <div
          className="h-[6px] rounded-sm w-full"
          style={{ background: template.accent, opacity: 0.9 }}
        />
        {/* Hero */}
        <div
          className="flex-1 rounded-sm"
          style={{ background: `linear-gradient(135deg, ${template.preview[0]}22, ${template.preview[1]}44)` }}
        />
        {/* Cards row */}
        <div className="flex gap-[2px] h-[8px]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ background: template.preview[i % 3] + '44' }}
            />
          ))}
        </div>
      </div>
      {selected && (
        <div
          className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: template.accent }}
        >
          <Check size={9} color="white" aria-hidden="true" />
        </div>
      )}
      <div className="px-2 py-1.5 bg-white/5">
        <p className="text-[10px] font-semibold text-[#C5C8D8]">{template.name}</p>
        <p className="text-[9px] text-[#6B7094]">{industryLabel}</p>
      </div>
    </div>
  );
}

// Website preview content based on industry
function WebsitePreview({
  industry,
  colorTheme,
  customColor,
  pages: selectedPages,
  mode,
}: {
  industry: Industry;
  colorTheme: ColorTheme;
  customColor: string;
  pages: Page[];
  mode: PreviewMode;
}) {
  const { t } = useI18n();
  const baseTheme = colorThemes.find((c) => c.id === colorTheme) ?? colorThemes[0];
  const theme =
    colorTheme === 'Custom'
      ? { ...baseTheme, primary: customColor, secondary: customColor }
      : baseTheme;
  const industryData = {
    Doctor: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&h=400&fit=crop&auto=format',
    Homeopathy: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?w=800&h=400&fit=crop&auto=format',
    School: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=400&fit=crop&auto=format',
    Hotel: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&auto=format',
    'Real Estate': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=400&fit=crop&auto=format',
    Restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop&auto=format',
  };
  const heroImage = industryData[industry];
  const industryLabel = t(INDUSTRY_MESSAGE_KEYS[industry]);
  const contentKeys = INDUSTRY_CONTENT_MESSAGE_KEYS[industry];
  const siteName =
    industry === 'Real Estate'
      ? t('preview.realEstateSiteName')
      : t('preview.siteName', { industry: industryLabel });
  const navPages = selectedPages.length > 0 ? selectedPages : (['Home', 'About', 'Services'] as Page[]);
  const navCtaKey =
    industry === 'Doctor'
      ? 'preview.navBookAppointment'
      : industry === 'Hotel'
        ? 'preview.navBookNow'
        : industry === 'Restaurant'
          ? 'preview.navReserveTable'
          : 'preview.navGetStarted';
  const heroCtaKey =
    industry === 'Doctor' || industry === 'Homeopathy'
      ? 'preview.heroBookConsultation'
      : 'preview.heroLearnMore';

  return (
    <div className="w-full h-full bg-white overflow-auto text-gray-900 font-sans rounded-b-lg" style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-3 border-b border-gray-100 sticky top-0 bg-white z-10 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md" style={{ background: theme.primary }} />
          <span className="font-bold text-sm text-gray-900">{siteName}</span>
        </div>
        <div className="flex gap-4">
          {navPages.slice(0, 5).map((p) => (
            <span key={p} className="text-xs font-medium text-gray-600 hover:text-gray-900 cursor-pointer">
              {t(PAGE_MESSAGE_KEYS[p])}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="text-xs font-semibold text-white px-3 py-1.5 rounded-md"
          style={{ background: theme.primary }}
        >
          {t(navCtaKey)}
        </button>
      </nav>

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ height: mode === 'mobile' ? '160px' : '220px' }}>
        <img src={heroImage} alt={industryLabel} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${theme.primary}CC, ${theme.secondary}99)` }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-white font-bold leading-tight" style={{ fontSize: mode === 'mobile' ? '14px' : '20px' }}>
            {t(contentKeys.headline)}
          </h1>
          <p className="text-white/80 mt-1" style={{ fontSize: mode === 'mobile' ? '10px' : '12px' }}>
            {t(contentKeys.sub)}
          </p>
          <button
            type="button"
            className="mt-3 text-xs font-semibold px-4 py-1.5 rounded-full bg-white"
            style={{ color: theme.primary }}
          >
            {t(heroCtaKey)}
          </button>
        </div>
      </div>

      {/* Feature cards */}
      <div className="px-6 py-5 grid grid-cols-3 gap-3">
        {['preview.featureSupport', 'preview.featureExperts', 'preview.featureRated'].map((itemKey, i) => (
          <div key={i} className="rounded-xl border border-gray-100 p-3 text-center shadow-sm">
            <div
              className="w-7 h-7 rounded-lg mx-auto mb-2 flex items-center justify-center"
              style={{ background: theme.primary + '22' }}
            >
              <div className="w-3 h-3 rounded-sm" style={{ background: theme.primary }} />
            </div>
            <p className="text-[10px] font-semibold text-gray-700">{t(itemKey)}</p>
          </div>
        ))}
      </div>

      {/* CTA strip */}
      <div className="mx-6 mb-6 rounded-xl p-4 text-center" style={{ background: theme.primary + '11' }}>
        <p className="text-xs font-semibold" style={{ color: theme.primary }}>
          {t('preview.ctaTitle')}
        </p>
        <button
          type="button"
          className="mt-2 text-[11px] text-white px-4 py-1.5 rounded-lg font-semibold"
          style={{ background: theme.primary }}
        >
          {t('preview.ctaButton')}
        </button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const { locale, setLocale, t } = useI18n();
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>('Doctor');
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [selectedColor, setSelectedColor] = useState<ColorTheme>('Blue');
  const [selectedPages, setSelectedPages] = useState<Page[]>(['Home', 'About', 'Services']);
  const [selectedFeatures, setSelectedFeatures] = useState<Feature[]>(['WhatsApp Integration', 'SEO']);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [openSections, setOpenSections] = useState<SidebarSection[]>(['industry', 'template', 'color', 'pages', 'features']);
  const [customColor, setCustomColor] = useState('#6366F1');
  const colorInputRef = useRef<HTMLInputElement>(null);

  const toggleSection = (s: SidebarSection) =>
    setOpenSections((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const togglePage = (p: Page) =>
    setSelectedPages((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);

  const toggleFeature = (f: Feature) =>
    setSelectedFeatures((prev) => prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]);

  const quote = calculateQuote({
    pagesCount: selectedPages.length,
    features: selectedFeatures,
  });
  const activeThemeBase = colorThemes.find((c) => c.id === selectedColor) ?? colorThemes[0];
  const activeThemePrimary =
    selectedColor === 'Custom' ? customColor : activeThemeBase.primary;
  const selectedIndustryLabel = t(INDUSTRY_MESSAGE_KEYS[selectedIndustry]);

  const tiers: { id: 'starter' | 'pro' | 'enterprise'; labelKey: string; price: string }[] = [
    { id: 'starter', labelKey: 'pricing.tierStarter', price: '₹15k' },
    { id: 'pro', labelKey: 'pricing.tierPro', price: '₹35k' },
    { id: 'enterprise', labelKey: 'pricing.tierEnterprise', price: '₹75k+' },
  ];

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: '#0D0F17', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* ── Top Nav ── */}
      <header
        className="flex items-center justify-between px-5 py-0 shrink-0 z-50"
        style={{
          height: '56px',
          background: '#0A0C13',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <img
              src={publicAsset('yyc3-icons/web/favicon-64.png')}
              alt="YYC³"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg"
            />
            <span className="text-sm font-bold text-white tracking-tight">{t('common.brand')}</span>
            <span className="hidden md:inline text-[10px] font-medium text-[#9DA3C0]">
              {t('common.productName')}
            </span>
          </div>
          <div className="w-px h-4 bg-white/10 mx-1" />
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(99,102,241,0.2)', color: '#A5B4FC' }}
          >
            {t('common.pro')}
          </span>
        </div>

        {/* Search */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg w-64" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={13} className="text-[#6B7094]" aria-hidden="true" />
          <span className="text-xs text-[#6B7094]">{t('header.searchPlaceholder')}</span>
          <kbd className="ml-auto text-[9px] text-[#6B7094] px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {t('header.searchShortcut')}
          </kbd>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div
            role="group"
            aria-label={t('common.language')}
            className="flex items-center gap-0.5 p-0.5 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <Languages size={12} className="text-[#6B7094] mx-1" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLocale('zh-CN')}
              aria-pressed={locale === 'zh-CN'}
              aria-label={t('common.switchToZh')}
              className="px-2 py-1 rounded-md text-[10px] font-semibold transition-colors"
              style={{
                background: locale === 'zh-CN' ? 'rgba(99,102,241,0.3)' : 'transparent',
                color: locale === 'zh-CN' ? '#E8EAF0' : '#6B7094',
              }}
            >
              {t('common.zhLabel')}
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              aria-label={t('common.switchToEn')}
              className="px-2 py-1 rounded-md text-[10px] font-semibold transition-colors"
              style={{
                background: locale === 'en' ? 'rgba(99,102,241,0.3)' : 'transparent',
                color: locale === 'en' ? '#E8EAF0' : '#6B7094',
              }}
            >
              {t('common.enLabel')}
            </button>
          </div>

          <button
            type="button"
            aria-label={t('header.notifications')}
            className="relative p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <Bell size={15} className="text-[#9DA3C0]" aria-hidden="true" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
          </button>
          <button
            type="button"
            aria-label={t('header.settings')}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors"
          >
            <Settings size={15} className="text-[#9DA3C0]" aria-hidden="true" />
          </button>
          <div className="w-px h-4 bg-white/10 mx-1" />
          <button
            type="button"
            aria-label={t('header.userMenu')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white" style={{ background: 'linear-gradient(135deg, #6366F1, #EC4899)' }}>
              AK
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-white leading-none">{t('header.userName')}</p>
              <p className="text-[10px] text-[#6B7094] leading-none mt-0.5">{t('header.userRole')}</p>
            </div>
            <ChevronDown size={12} className="text-[#6B7094]" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Sidebar ── */}
        <aside
          aria-label={t('sidebar.industry')}
          className="flex flex-col overflow-y-auto shrink-0"
          style={{
            width: '256px',
            background: '#0A0C13',
            borderRight: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="flex-1 p-3 space-y-1">

            {/* Industry */}
            <SectionHeader label={t(SECTION_MESSAGE_KEYS.industry)} open={openSections.includes('industry')} onClick={() => toggleSection('industry')} />
            {openSections.includes('industry') && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
                  {industries.map((ind) => {
                    const active = selectedIndustry === ind.id;
                    const label = t(INDUSTRY_MESSAGE_KEYS[ind.id]);
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setSelectedIndustry(ind.id)}
                        aria-pressed={active}
                        aria-label={t('a11y.selectIndustry', { name: label })}
                        className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-all duration-150"
                        style={{
                          background: active ? ind.color + '22' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${active ? ind.color + '55' : 'rgba(255,255,255,0.06)'}`,
                        }}
                      >
                        <span style={{ color: active ? ind.color : '#6B7094' }}>{ind.icon}</span>
                        <span className="text-[11px] font-medium" style={{ color: active ? '#E8EAF0' : '#9DA3C0' }}>
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Template */}
            <SectionHeader label={t(SECTION_MESSAGE_KEYS.template)} open={openSections.includes('template')} onClick={() => toggleSection('template')} />
            {openSections.includes('template') && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-2 px-1 pb-2">
                  {templates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => { setSelectedTemplate(tpl.id); setSelectedIndustry(tpl.industry as Industry); }}
                      aria-pressed={selectedTemplate === tpl.id}
                      aria-label={t('a11y.selectTemplate', { name: tpl.name })}
                      className="block w-full text-left"
                    >
                      <TemplateThumbnail
                        t={tpl}
                        selected={selectedTemplate === tpl.id}
                        industryLabel={t(INDUSTRY_MESSAGE_KEYS[tpl.industry as Industry])}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Color Theme */}
            <SectionHeader label={t(SECTION_MESSAGE_KEYS.color)} open={openSections.includes('color')} onClick={() => toggleSection('color')} />
            {openSections.includes('color') && (
              <div className="overflow-hidden">
                <div className="space-y-1 px-1 pb-2">
                  {colorThemes.map((ct) => {
                    const active = selectedColor === ct.id;
                    const label = t(COLOR_THEME_MESSAGE_KEYS[ct.id]);
                    const swatchPrimary = ct.id === 'Custom' ? customColor : ct.primary;
                    return (
                      <div key={ct.id} className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedColor(ct.id);
                            if (ct.id === 'Custom' && colorInputRef.current) colorInputRef.current.click();
                          }}
                          aria-pressed={active}
                          aria-label={t('a11y.selectTheme', { name: label })}
                          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                          style={{
                            background: active ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)',
                            border: `1px solid ${active ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.05)'}`,
                          }}
                        >
                          <div className="flex" aria-hidden="true">
                            <div className="w-4 h-4 rounded-l-full" style={{ background: swatchPrimary }} />
                            <div className="w-4 h-4 rounded-r-full" style={{ background: ct.secondary }} />
                          </div>
                          <span className="text-[11px] font-medium text-[#C5C8D8] flex-1 text-left">{label}</span>
                          {active && <Check size={11} className="text-white/60" aria-hidden="true" />}
                        </button>
                        {ct.id === 'Custom' && (
                          <input
                            ref={colorInputRef}
                            type="color"
                            value={customColor}
                            onChange={(e) => setCustomColor(e.target.value)}
                            aria-label={label}
                            className="w-0 h-0 opacity-0 absolute pointer-events-none"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Pages */}
            <SectionHeader label={t(SECTION_MESSAGE_KEYS.pages)} open={openSections.includes('pages')} onClick={() => toggleSection('pages')} />
            {openSections.includes('pages') && (
              <div className="overflow-hidden">
                <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
                  {pages.map((p) => {
                    const active = selectedPages.includes(p.id);
                    const label = t(PAGE_MESSAGE_KEYS[p.id]);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => togglePage(p.id)}
                        aria-pressed={active}
                        aria-label={t('a11y.togglePage', { name: label })}
                        className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                        style={{
                          background: active ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                          border: `1px solid ${active ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
                        }}
                      >
                        <span style={{ color: active ? '#A5B4FC' : '#6B7094' }}>{p.icon}</span>
                        <span className="text-[11px] font-medium" style={{ color: active ? '#E8EAF0' : '#9DA3C0' }}>
                          {label}
                        </span>
                        {active && <Check size={10} className="ml-auto text-[#6366F1]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="h-px bg-white/5 my-1" />

            {/* Features */}
            <SectionHeader label={t(SECTION_MESSAGE_KEYS.features)} open={openSections.includes('features')} onClick={() => toggleSection('features')} />
            {openSections.includes('features') && (
              <div className="overflow-hidden">
                <div className="space-y-1 px-1 pb-2">
                  {features.map((f) => {
                    const active = selectedFeatures.includes(f.id);
                    const label = t(FEATURE_MESSAGE_KEYS[f.id]);
                    const featurePricing = FEATURE_PRICING[f.id];
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleFeature(f.id)}
                        aria-pressed={active}
                        aria-label={t('a11y.toggleFeature', { name: label })}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                        style={{
                          background: active ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${active ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.05)'}`,
                        }}
                      >
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                          style={{ background: active ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.06)' }}
                        >
                          <span style={{ color: active ? '#A5B4FC' : '#6B7094' }}>{f.icon}</span>
                        </div>
                        <span className="text-[11px] font-medium flex-1 text-left" style={{ color: active ? '#E8EAF0' : '#9DA3C0' }}>
                          {label}
                        </span>
                        <span className="text-[9px] font-mono" style={{ color: active ? '#6366F1' : '#4A4F6A' }}>
                          +{formatINRCompact(featurePricing.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar bottom: project count */}
          <div className="p-3 border-t border-white/5">
            <button
              type="button"
              aria-label={t('sidebar.activeProjectsAria')}
              className="w-full flex items-center gap-2 px-2 py-2 rounded-lg"
              style={{ background: 'rgba(99,102,241,0.08)' }}
            >
              <LayoutGrid size={13} className="text-[#6366F1]" aria-hidden="true" />
              <span className="text-[11px] text-[#9DA3C0]">{t('sidebar.activeProjects')}</span>
              <ChevronRight size={11} className="ml-auto text-[#6B7094]" aria-hidden="true" />
            </button>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 flex flex-col overflow-hidden" style={{ background: '#0D0F17' }}>

          {/* Top bar: preview controls + action buttons */}
          <div
            className="flex items-center justify-between px-5 py-3 shrink-0 flex-wrap gap-2"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Preview mode toggle */}
            <div className="flex items-center gap-3">
              <div
                role="group"
                aria-label={t('preview.previewModeGroup')}
                className="flex items-center gap-0.5 p-1 rounded-lg"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  aria-pressed={previewMode === 'desktop'}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: previewMode === 'desktop' ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: previewMode === 'desktop' ? '#E8EAF0' : '#6B7094',
                  }}
                >
                  <Monitor size={13} aria-hidden="true" />
                  {t('preview.desktop')}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  aria-pressed={previewMode === 'mobile'}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
                  style={{
                    background: previewMode === 'mobile' ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: previewMode === 'mobile' ? '#E8EAF0' : '#6B7094',
                  }}
                >
                  <Smartphone size={13} aria-hidden="true" />
                  {t('preview.mobile')}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" aria-hidden="true" />
                <span className="text-xs text-[#6B7094]">{t('preview.livePreview')}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
                style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <FileText size={13} aria-hidden="true" />
                {t('preview.generateProposal')}
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
                style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Download size={13} aria-hidden="true" />
                {t('preview.downloadPdf')}
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{ background: 'rgba(99,102,241,0.15)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.3)' }}
              >
                <Send size={13} aria-hidden="true" />
                {t('preview.sendQuotation')}
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
              >
                <Rocket size={13} aria-hidden="true" />
                {t('preview.startProject')}
              </button>
            </div>
          </div>

          {/* Content grid */}
          <div className="flex-1 overflow-auto p-5 gap-5 grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) 320px' }}>

            {/* Left: Preview */}
            <div className="flex flex-col gap-4 min-w-0">
              {/* Browser chrome */}
              <div
                className="flex-1 rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: '#13151F',
                  border: '1px solid rgba(255,255,255,0.08)',
                  minHeight: '400px',
                }}
              >
                {/* Browser bar */}
                <div
                  className="flex items-center gap-3 px-4 py-2.5 shrink-0"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#0F1117' }}
                >
                  <div className="flex gap-1.5" aria-hidden="true">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#10B981]/70" />
                  </div>
                  <div
                    aria-label={t('preview.addressBar')}
                    className="flex-1 flex items-center gap-2 px-3 py-1 rounded-md"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <Globe size={11} className="text-[#6B7094]" aria-hidden="true" />
                    <span className="text-[11px] text-[#6B7094] font-mono">
                      {INDUSTRY_SLUGS[selectedIndustry]}.{t('preview.domainSuffix')}
                    </span>
                  </div>
                  <Star size={12} className="text-[#6B7094]" aria-hidden="true" />
                </div>

                {/* Preview frame */}
                <div
                  className="flex-1 flex items-start justify-center overflow-auto"
                  style={{ background: '#0D0F17', padding: previewMode === 'mobile' ? '24px' : '0' }}
                >
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={
                      previewMode === 'mobile'
                        ? {
                            width: '375px',
                            height: '667px',
                            borderRadius: '24px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                          }
                        : {
                            width: '100%',
                            height: '100%',
                            borderRadius: '0',
                          }
                    }
                  >
                    <WebsitePreview
                      industry={selectedIndustry}
                      colorTheme={selectedColor}
                      customColor={customColor}
                      pages={selectedPages}
                      mode={previewMode}
                    />
                  </div>
                </div>
              </div>

              {/* Feature tags summary */}
              <div
                className="rounded-xl p-4"
                style={{ background: '#13151F', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-[#E8EAF0]">{t('configuration.title')}</p>
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(99,102,241,0.15)', color: '#A5B4FC' }}
                  >
                    {t('configuration.summary', {
                      pages: selectedPages.length,
                      features: selectedFeatures.length,
                    })}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span
                    className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full"
                    style={{ background: activeThemePrimary + '22', color: activeThemePrimary }}
                  >
                    {industries.find((i) => i.id === selectedIndustry)?.icon}
                    {selectedIndustryLabel}
                  </span>
                  {selectedPages.map((p) => (
                    <span
                      key={p}
                      className="text-[10px] px-2 py-1 rounded-full text-[#9DA3C0]"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                    >
                      {t(PAGE_MESSAGE_KEYS[p])}
                    </span>
                  ))}
                  {selectedFeatures.map((f) => (
                    <span
                      key={f}
                      className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full"
                      style={{ background: 'rgba(99,102,241,0.12)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.25)' }}
                    >
                      {features.find((x) => x.id === f)?.icon}
                      {t(FEATURE_MESSAGE_KEYS[f])}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">

              {/* Timeline card */}
              <div
                className="rounded-xl p-4"
                style={{ background: '#13151F', border: '1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock size={14} className="text-[#F59E0B]" aria-hidden="true" />
                  <p className="text-xs font-semibold text-[#E8EAF0]">{t('timeline.title')}</p>
                </div>
                <div className="space-y-2.5">
                  {quote.timeline.map((phase) => (
                    <div key={phase.id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] text-[#9DA3C0]">{t(PHASE_MESSAGE_KEYS[phase.id])}</span>
                        <span className="text-[10px] font-mono text-[#6B7094]">
                          {t('timeline.daysShort', { days: phase.days })}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/5">
                        <div
                          className="h-1.5 rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(100, (phase.days / quote.totalDays) * 100)}%`,
                            background: PHASE_COLORS[phase.id],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-4 flex items-center justify-between px-3 py-2 rounded-lg"
                  style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}
                >
                  <span className="text-[11px] text-[#FCD34D]">{t('timeline.estimatedDelivery')}</span>
                  <span className="text-[11px] font-bold text-[#F59E0B] font-mono">
                    {t('timeline.days', { days: quote.totalDays })}
                  </span>
                </div>
              </div>

              {/* Pricing card */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: '1px solid rgba(99,102,241,0.3)' }}
              >
                {/* Header */}
                <div
                  className="px-4 py-3 flex items-center justify-between"
                  style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))', borderBottom: '1px solid rgba(99,102,241,0.2)' }}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign size={14} className="text-[#A5B4FC]" aria-hidden="true" />
                    <p className="text-xs font-bold text-white">{t('pricing.title')}</p>
                  </div>
                  <span
                    className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(99,102,241,0.3)', color: '#C4B5FD' }}
                  >
                    {t('pricing.badge')}
                  </span>
                </div>

                <div className="p-4 space-y-3" style={{ background: '#13151F' }}>
                  {/* Price breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[11px] text-[#9DA3C0]">
                        {t('pricing.baseWebsite', { pages: selectedPages.length })}
                      </span>
                      <span className="text-[11px] font-mono text-[#C5C8D8]">
                        {formatINR(quote.basePrice + quote.pagePrice)}
                      </span>
                    </div>
                    {selectedFeatures.map((f) => (
                      <div key={f} className="flex justify-between items-center">
                        <span className="text-[11px] text-[#9DA3C0] flex items-center gap-1">
                          {features.find((x) => x.id === f)?.icon}
                          {t(FEATURE_MESSAGE_KEYS[f])}
                        </span>
                        <span className="text-[11px] font-mono text-[#C5C8D8]">
                          {formatINR(FEATURE_PRICING[f].price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Total */}
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-white">{t('pricing.total')}</span>
                    <div className="text-right">
                      <span
                        className="text-xl font-bold"
                        style={{ color: '#A5B4FC' }}
                      >
                        {formatINR(quote.totalPrice)}
                      </span>
                      <p className="text-[9px] text-[#6B7094] mt-0.5">
                        {t('pricing.approxUsd', { amount: quote.approxUsd })}
                      </p>
                    </div>
                  </div>

                  {/* Tier badges */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {tiers.map((tier) => {
                      const active = quote.tier === tier.id;
                      return (
                        <div
                          key={tier.id}
                          className="text-center py-2 rounded-lg"
                          style={{
                            background: active ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${active ? 'rgba(99,102,241,0.5)' : 'rgba(255,255,255,0.06)'}`,
                          }}
                        >
                          <p className="text-[9px] font-bold" style={{ color: active ? '#A5B4FC' : '#4A4F6A' }}>
                            {t(tier.labelKey)}
                          </p>
                          <p className="text-[10px] font-mono mt-0.5" style={{ color: active ? '#C4B5FD' : '#4A4F6A' }}>
                            {tier.price}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
                  >
                    <Rocket size={14} aria-hidden="true" />
                    {t('pricing.startProject')}
                  </button>
                  <button
                    type="button"
                    className="w-full py-2 rounded-xl text-xs font-semibold transition-all hover:bg-white/8 flex items-center justify-center gap-2"
                    style={{ background: 'rgba(255,255,255,0.04)', color: '#9DA3C0', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <Send size={12} aria-hidden="true" />
                    {t('pricing.sendToClient')}
                  </button>
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { labelKey: 'stats.projectsDone', valueKey: 'stats.projectsValue', icon: <Check size={12} />, color: '#10B981' },
                  { labelKey: 'stats.avgRating', valueKey: 'stats.ratingValue', icon: <Star size={12} />, color: '#F59E0B' },
                  { labelKey: 'stats.clients', valueKey: 'stats.clientsValue', icon: <Globe size={12} />, color: '#6366F1' },
                  { labelKey: 'stats.thisMonth', valueKey: 'stats.monthValue', icon: <DollarSign size={12} />, color: '#EC4899' },
                ].map((stat) => (
                  <div
                    key={stat.labelKey}
                    className="rounded-xl p-3"
                    style={{ background: '#13151F', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span style={{ color: stat.color }}>{stat.icon}</span>
                      <span className="text-[10px] text-[#6B7094]">{t(stat.labelKey)}</span>
                    </div>
                    <p className="text-sm font-bold text-white">{t(stat.valueKey)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
