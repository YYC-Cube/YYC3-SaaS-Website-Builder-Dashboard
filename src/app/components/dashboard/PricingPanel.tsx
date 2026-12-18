/**
 * file: PricingPanel.tsx
 * description: 套餐报价面板 — 明细、合计、美元估算、档位与操作按钮
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[pricing],[quote]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染价格明细与档位徽章，并通过回调触发发送给客户与启动项目。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../data/catalog, ../../lib/pricing
 * exports: PricingPanel, PricingPanelProps
 * notes: 价格数值来自 pricing.ts 单一事实源，组件不重复计算。
 */

import { DollarSign, Rocket, Send } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import {
  FEATURE_MESSAGE_KEYS,
  TIER_ITEMS,
  features,
  type Feature,
} from '../../data/catalog';
import {
  CURRENCIES,
  CURRENCY_LABEL_KEYS,
  FEATURE_PRICING,
  formatCurrency,
  formatCurrencyCompact,
  type Currency,
  type QuoteSummary,
} from '../../lib/pricing';

export interface PricingPanelProps {
  quote: QuoteSummary;
  selectedPagesCount: number;
  selectedFeatures: Feature[];
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  projectStarted: boolean;
  onSendToClient: () => void;
  onStartProject: () => void;
}

export function PricingPanel({
  quote,
  selectedPagesCount,
  selectedFeatures,
  currency,
  onCurrencyChange,
  projectStarted,
  onSendToClient,
  onStartProject,
}: PricingPanelProps) {
  const { t } = useI18n();

  return (
    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(99,102,241,0.3)' }}>
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))',
          borderBottom: '1px solid rgba(99,102,241,0.2)',
        }}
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
        {/* Currency selector */}
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="quote-currency" className="text-[10px] text-[#8A90B3]">
            {t('currency.label')}
          </label>
          <select
            id="quote-currency"
            aria-label={t('currency.label')}
            value={currency}
            onChange={(event) => onCurrencyChange(event.target.value as Currency)}
            className="text-[10px] font-medium rounded-md px-2 py-1 outline-none"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#E8EAF0', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {CURRENCIES.map((item) => (
              <option key={item} value={item} style={{ background: '#13151F', color: '#E8EAF0' }}>
                {t(CURRENCY_LABEL_KEYS[item])}
              </option>
            ))}
          </select>
        </div>

        {/* Price breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-[#9DA3C0]">
              {t('pricing.baseWebsite', { pages: selectedPagesCount })}
            </span>
            <span className="text-[11px] font-mono text-[#C5C8D8]">
              {formatCurrency(quote.basePrice + quote.pagePrice, currency)}
            </span>
          </div>
          {selectedFeatures.map((feature) => {
            const Icon = features.find((item) => item.id === feature)?.icon;
            return (
              <div key={feature} className="flex justify-between items-center">
                <span className="text-[11px] text-[#9DA3C0] flex items-center gap-1">
                  {Icon && <Icon size={14} aria-hidden="true" />}
                  {t(FEATURE_MESSAGE_KEYS[feature])}
                </span>
                <span className="text-[11px] font-mono text-[#C5C8D8]">
                  {formatCurrency(FEATURE_PRICING[feature].price, currency)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="h-px bg-white/5" />

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-sm font-bold text-white">{t('pricing.total')}</span>
          <div className="text-right">
            <span className="text-xl font-bold" style={{ color: '#A5B4FC' }}>
              {formatCurrency(quote.totalPrice, currency)}
            </span>
            <p className="text-[9px] text-[#8A90B3] mt-0.5">
              {t('pricing.approxUsd', { amount: quote.approxUsd })}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-[11px] text-[#8A90B3]">{t('pricing.deposit')}</span>
          <span className="text-[11px] font-mono text-[#C5C8D8]">
            {formatCurrency(quote.depositPrice, currency)}
          </span>
        </div>

        {/* Tier badges */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {TIER_ITEMS.map((tier) => {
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
                <p className="text-[9px] font-bold" style={{ color: active ? '#A5B4FC' : '#7E84A6' }}>
                  {t(tier.labelKey)}
                </p>
                <p className="text-[10px] font-mono mt-0.5" style={{ color: active ? '#C4B5FD' : '#7E84A6' }}>
                  {formatCurrencyCompact(tier.priceINR, currency)}{tier.suffix}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={onStartProject}
          className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
        >
          <Rocket size={14} aria-hidden="true" />
          {projectStarted ? t('proposal.startedButton') : t('pricing.startProject')}
        </button>
        <button
          type="button"
          onClick={onSendToClient}
          className="w-full py-2 rounded-xl text-xs font-semibold transition-all hover:bg-white/8 flex items-center justify-center gap-2"
          style={{ background: 'rgba(255,255,255,0.04)', color: '#9DA3C0', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Send size={12} aria-hidden="true" />
          {t('pricing.sendToClient')}
        </button>
      </div>
    </div>
  );
}
