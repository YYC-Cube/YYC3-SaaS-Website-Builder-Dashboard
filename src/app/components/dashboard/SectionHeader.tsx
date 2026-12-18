/**
 * file: SectionHeader.tsx
 * description: 侧边栏分组标题按钮 — 展开 / 折叠状态与无障碍属性
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[sidebar],[a11y]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染配置侧栏分组标题，带 aria-expanded 与本地化折叠提示。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext
 * exports: SectionHeader
 * notes: 作为按钮使用，须提供 label 与受控 open 状态。
 */

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';

export interface SectionHeaderProps {
  label: string;
  open: boolean;
  onClick: () => void;
}

export function SectionHeader({ label, open, onClick }: SectionHeaderProps) {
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
