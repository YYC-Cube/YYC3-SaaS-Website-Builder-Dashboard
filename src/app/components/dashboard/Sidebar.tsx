/**
 * file: Sidebar.tsx
 * description: 配置侧栏 — 行业、模板、配色主题、页面与功能选择
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[sidebar],[configuration]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染五个可折叠配置分组及活动项目入口，提供 aria-pressed / aria-expanded 状态。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../data/catalog, ../../lib/pricing, ./SectionHeader, ./TemplateThumbnail
 * exports: Sidebar, SidebarProps
 * notes: 选项选中状态由 App 统一管理，侧栏仅持有分组展开状态与自定义取色输入引用。
 */

import { useRef, useState } from 'react';
import { Check, LayoutGrid, ChevronRight, RotateCcw, X } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import {
  INDUSTRY_MESSAGE_KEYS,
  COLOR_THEME_MESSAGE_KEYS,
  PAGE_MESSAGE_KEYS,
  FEATURE_MESSAGE_KEYS,
  SECTION_MESSAGE_KEYS,
  industries,
  colorThemes,
  pages,
  features,
  templates,
  type Industry,
  type ColorTheme,
  type Page,
  type Feature,
  type SidebarSection,
} from '../../data/catalog';
import { FEATURE_PRICING, formatCurrencyCompact, type Currency } from '../../lib/pricing';
import { SectionHeader } from './SectionHeader';
import { TemplateThumbnail } from './TemplateThumbnail';

export interface SidebarProps {
  open: boolean;
  onClose: () => void;
  currency: Currency;
  onResetConfig: () => void;
  selectedIndustry: Industry;
  onSelectIndustry: (industry: Industry) => void;
  selectedTemplate: number;
  onSelectTemplate: (templateId: number, industry: Industry) => void;
  selectedColor: ColorTheme;
  onSelectColor: (color: ColorTheme) => void;
  customColor: string;
  onCustomColorChange: (color: string) => void;
  selectedPages: Page[];
  onTogglePage: (page: Page) => void;
  selectedFeatures: Feature[];
  onToggleFeature: (feature: Feature) => void;
}

export function Sidebar({
  open,
  onClose,
  currency,
  onResetConfig,
  selectedIndustry,
  onSelectIndustry,
  selectedTemplate,
  onSelectTemplate,
  selectedColor,
  onSelectColor,
  customColor,
  onCustomColorChange,
  selectedPages,
  onTogglePage,
  selectedFeatures,
  onToggleFeature,
}: SidebarProps) {
  const { t } = useI18n();
  const [openSections, setOpenSections] = useState<SidebarSection[]>([
    'industry',
    'template',
    'color',
    'pages',
    'features',
  ]);
  const colorInputRef = useRef<HTMLInputElement>(null);

  const toggleSection = (section: SidebarSection) =>
    setOpenSections((prev) =>
      prev.includes(section) ? prev.filter((item) => item !== section) : [...prev, section],
    );

  return (
    <aside
      id="app-sidebar"
      aria-label={t('sidebar.industry')}
      className={`fixed top-14 bottom-0 left-0 z-[70] w-64 max-w-[85vw] flex flex-col overflow-y-auto shrink-0 transition-transform duration-300 lg:static lg:top-auto lg:bottom-auto lg:z-auto lg:translate-x-0 lg:transition-none ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
      style={{
        background: '#0A0C13',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="lg:hidden flex items-center justify-between px-3 pt-3 pb-1">
        <span className="text-[11px] font-semibold tracking-widest uppercase text-[#9DA3C0]">
          {t('common.productName')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('sidebar.close')}
          className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
        >
          <X size={15} className="text-[#C5C8D8]" aria-hidden="true" />
        </button>
      </div>
      <div className="flex-1 p-3 space-y-1">
        {/* Industry */}
        <SectionHeader
          label={t(SECTION_MESSAGE_KEYS.industry)}
          open={openSections.includes('industry')}
          onClick={() => toggleSection('industry')}
        />
        {openSections.includes('industry') && (
          <div className="overflow-hidden">
            <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
              {industries.map((ind) => {
                const active = selectedIndustry === ind.id;
                const label = t(INDUSTRY_MESSAGE_KEYS[ind.id]);
                const Icon = ind.icon;
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => onSelectIndustry(ind.id)}
                    aria-pressed={active}
                    aria-label={t('a11y.selectIndustry', { name: label })}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-all duration-150"
                    style={{
                      background: active ? ind.color + '22' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${active ? ind.color + '55' : 'rgba(255,255,255,0.06)'}`,
                    }}
                  >
                    <span style={{ color: active ? ind.color : '#8A90B3' }}>
                      <Icon size={15} aria-hidden="true" />
                    </span>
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
        <SectionHeader
          label={t(SECTION_MESSAGE_KEYS.template)}
          open={openSections.includes('template')}
          onClick={() => toggleSection('template')}
        />
        {openSections.includes('template') && (
          <div className="overflow-hidden">
            <div className="grid grid-cols-2 gap-2 px-1 pb-2">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => onSelectTemplate(tpl.id, tpl.industry)}
                  aria-pressed={selectedTemplate === tpl.id}
                  aria-label={t('a11y.selectTemplate', { name: tpl.name })}
                  className="block w-full text-left"
                >
                  <TemplateThumbnail
                    t={tpl}
                    selected={selectedTemplate === tpl.id}
                    industryLabel={t(INDUSTRY_MESSAGE_KEYS[tpl.industry])}
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="h-px bg-white/5 my-1" />

        {/* Color Theme */}
        <SectionHeader
          label={t(SECTION_MESSAGE_KEYS.color)}
          open={openSections.includes('color')}
          onClick={() => toggleSection('color')}
        />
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
                        onSelectColor(ct.id);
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
                        onChange={(event) => onCustomColorChange(event.target.value)}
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
        <SectionHeader
          label={t(SECTION_MESSAGE_KEYS.pages)}
          open={openSections.includes('pages')}
          onClick={() => toggleSection('pages')}
        />
        {openSections.includes('pages') && (
          <div className="overflow-hidden">
            <div className="grid grid-cols-2 gap-1.5 px-1 pb-2">
              {pages.map((page) => {
                const active = selectedPages.includes(page.id);
                const label = t(PAGE_MESSAGE_KEYS[page.id]);
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => onTogglePage(page.id)}
                    aria-pressed={active}
                    aria-label={t('a11y.togglePage', { name: label })}
                    className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg transition-all duration-150"
                    style={{
                      background: active ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${active ? 'rgba(99,102,241,0.4)' : 'rgba(255,255,255,0.06)'}`,
                    }}
                  >
                    <span style={{ color: active ? '#A5B4FC' : '#8A90B3' }}>
                      <Icon size={13} aria-hidden="true" />
                    </span>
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
        <SectionHeader
          label={t(SECTION_MESSAGE_KEYS.features)}
          open={openSections.includes('features')}
          onClick={() => toggleSection('features')}
        />
        {openSections.includes('features') && (
          <div className="overflow-hidden">
            <div className="space-y-1 px-1 pb-2">
              {features.map((feature) => {
                const active = selectedFeatures.includes(feature.id);
                const label = t(FEATURE_MESSAGE_KEYS[feature.id]);
                const featurePricing = FEATURE_PRICING[feature.id];
                const Icon = feature.icon;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => onToggleFeature(feature.id)}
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
                      <span style={{ color: active ? '#A5B4FC' : '#8A90B3' }}>
                        <Icon size={14} aria-hidden="true" />
                      </span>
                    </div>
                    <span className="text-[11px] font-medium flex-1 text-left" style={{ color: active ? '#E8EAF0' : '#9DA3C0' }}>
                      {label}
                    </span>
                    <span className="text-[9px] font-mono" style={{ color: active ? '#6366F1' : '#7E84A6' }}>
                      +{formatCurrencyCompact(featurePricing.price, currency)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sidebar bottom: reset config + project count */}
      <div className="p-3 border-t border-white/5 space-y-2">
        <button
          type="button"
          onClick={onResetConfig}
          className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-white/5 transition-colors"
        >
          <RotateCcw size={13} className="text-[#8A90B3]" aria-hidden="true" />
          <span className="text-[11px] text-[#C5C8D8]">{t('header.resetConfig')}</span>
        </button>
        <button
          type="button"
          aria-label={t('sidebar.activeProjectsAria')}
          className="w-full flex items-center gap-2 px-2 py-2 rounded-lg"
          style={{ background: 'rgba(99,102,241,0.08)' }}
        >
          <LayoutGrid size={13} className="text-[#6366F1]" aria-hidden="true" />
          <span className="text-[11px] text-[#9DA3C0]">{t('sidebar.activeProjects')}</span>
          <ChevronRight size={11} className="ml-auto text-[#8A90B3]" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
