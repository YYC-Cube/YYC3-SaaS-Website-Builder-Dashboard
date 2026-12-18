/**
 * file: ConfigurationSummary.tsx
 * description: 已选配置摘要卡片 — 展示行业、页面与功能标签
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[summary],[configuration]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染当前行业、页面数量与功能数量标签，主题色随自定义取色同步变化。
 *
 * dependencies: react, ../../context/I18nContext, ../../data/catalog
 * exports: ConfigurationSummary, ConfigurationSummaryProps
 * notes: 展示文案全部来自 i18n，兜底使用英文原始 ID 不会出现（映射表覆盖全部选项）。
 */

import { useI18n } from '../../context/I18nContext';
import {
  INDUSTRY_MESSAGE_KEYS,
  PAGE_MESSAGE_KEYS,
  FEATURE_MESSAGE_KEYS,
  industries,
  features,
  type Industry,
  type Page,
  type Feature,
} from '../../data/catalog';

export interface ConfigurationSummaryProps {
  selectedIndustry: Industry;
  selectedPages: Page[];
  selectedFeatures: Feature[];
  activeThemePrimary: string;
}

export function ConfigurationSummary({
  selectedIndustry,
  selectedPages,
  selectedFeatures,
  activeThemePrimary,
}: ConfigurationSummaryProps) {
  const { t } = useI18n();
  const activeIndustry = industries.find((item) => item.id === selectedIndustry);
  const ActiveIndustryIcon = activeIndustry?.icon;

  return (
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
          {ActiveIndustryIcon && <ActiveIndustryIcon size={12} aria-hidden="true" />}
          {t(INDUSTRY_MESSAGE_KEYS[selectedIndustry])}
        </span>
        {selectedPages.map((page) => (
          <span
            key={page}
            className="text-[10px] px-2 py-1 rounded-full text-[#9DA3C0]"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            {t(PAGE_MESSAGE_KEYS[page])}
          </span>
        ))}
        {selectedFeatures.map((feature) => {
          const Icon = features.find((item) => item.id === feature)?.icon;
          return (
            <span
              key={feature}
              className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full"
              style={{ background: 'rgba(99,102,241,0.12)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.25)' }}
            >
              {Icon && <Icon size={12} aria-hidden="true" />}
              {t(FEATURE_MESSAGE_KEYS[feature])}
            </span>
          );
        })}
      </div>
    </div>
  );
}
