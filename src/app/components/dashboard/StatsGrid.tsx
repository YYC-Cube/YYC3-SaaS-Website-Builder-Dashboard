/**
 * file: StatsGrid.tsx
 * description: 快速统计网格 — 已完成项目、平均评分、客户数与本月营收
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[stats],[dashboard]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染 2×2 统计卡片，数值与标签均来自 i18n 与 catalog。
 *
 * dependencies: react, ../../context/I18nContext, ../../data/catalog
 * exports: StatsGrid
 * notes: 当前为演示数据，仅用于界面展示，不代表真实业务指标。
 */

import { useI18n } from '../../context/I18nContext';
import { STAT_ITEMS } from '../../data/catalog';

export function StatsGrid() {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-2 gap-3">
      {STAT_ITEMS.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.labelKey}
            className="rounded-xl p-3"
            style={{ background: '#13151F', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span style={{ color: stat.color }}>
                <Icon size={12} aria-hidden="true" />
              </span>
              <span className="text-[10px] text-[#6B7094]">{t(stat.labelKey)}</span>
            </div>
            <p className="text-sm font-bold text-white">{t(stat.valueKey)}</p>
          </div>
        );
      })}
    </div>
  );
}
