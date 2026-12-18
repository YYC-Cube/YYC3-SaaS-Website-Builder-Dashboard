/**
 * file: WebsitePreview.tsx
 * description: 实时站点预览 — 按行业、配色、自定义色、页面与设备模式渲染模拟站点
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[preview],[website]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染导航、Hero、特性卡片与 CTA 条，全部文案与行业主视觉由当前语种和选择驱动。
 *
 * dependencies: react, ../../context/I18nContext, ../../data/catalog
 * exports: WebsitePreview, WebsitePreviewProps
 * notes: hero 图片来自 Unsplash 公开链接，离线时降级为空背景。
 */

import { useI18n } from '../../context/I18nContext';
import { publicAsset } from '../../lib/assets';
import {
  INDUSTRY_MESSAGE_KEYS,
  INDUSTRY_CONTENT_MESSAGE_KEYS,
  INDUSTRY_HERO_IMAGES,
  PAGE_MESSAGE_KEYS,
  PREVIEW_FEATURE_KEYS,
  colorThemes,
  type Industry,
  type ColorTheme,
  type Page,
  type PreviewMode,
} from '../../data/catalog';

export interface WebsitePreviewProps {
  industry: Industry;
  colorTheme: ColorTheme;
  customColor: string;
  pages: Page[];
  mode: PreviewMode;
}

export function WebsitePreview({
  industry,
  colorTheme,
  customColor,
  pages: selectedPages,
  mode,
}: WebsitePreviewProps) {
  const { t } = useI18n();
  const baseTheme = colorThemes.find((c) => c.id === colorTheme) ?? colorThemes[0];
  const theme =
    colorTheme === 'Custom'
      ? { ...baseTheme, primary: customColor, secondary: customColor }
      : baseTheme;
  const heroImage = publicAsset(INDUSTRY_HERO_IMAGES[industry]);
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
    <div
      className="w-full h-full bg-white overflow-auto text-gray-900 font-sans rounded-b-lg"
      style={{ fontFamily: 'system-ui, sans-serif' }}
    >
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
        <img
          src={heroImage}
          alt={industryLabel}
          width={800}
          height={400}
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(135deg, ${theme.primary}CC, ${theme.secondary}99)` }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h2 className="text-white font-bold leading-tight" style={{ fontSize: mode === 'mobile' ? '14px' : '20px' }}>
            {t(contentKeys.headline)}
          </h2>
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
        {PREVIEW_FEATURE_KEYS.map((itemKey, i) => (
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
