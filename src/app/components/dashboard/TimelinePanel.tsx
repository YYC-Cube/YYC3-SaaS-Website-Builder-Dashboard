/**
 * file: TimelinePanel.tsx
 * description: 项目周期面板 — 四阶段进度条与预计交付天数
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[timeline],[pricing]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 基于 calculateQuote 输出的 timeline 与 totalDays 渲染阶段进度条与交付摘要。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../data/catalog, ../../lib/pricing
 * exports: TimelinePanel, TimelinePanelProps
 * notes: 阶段宽度按 phase.days / totalDays 计算并限制在 100% 以内。
 */

import { Clock } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { PHASE_MESSAGE_KEYS, PHASE_COLORS } from '../../data/catalog';
import type { QuoteSummary } from '../../lib/pricing';

export interface TimelinePanelProps {
  quote: QuoteSummary;
}

export function TimelinePanel({ quote }: TimelinePanelProps) {
  const { t } = useI18n();

  return (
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
  );
}
