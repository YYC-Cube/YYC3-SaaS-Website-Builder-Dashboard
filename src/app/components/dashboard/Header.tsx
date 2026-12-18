/**
 * file: Header.tsx
 * description: 顶部导航栏 — YYC³ 品牌图标、语言切换器、搜索与账户操作
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[header],[i18n]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染品牌标识、中英文切换组、搜索占位、通知/设置/账户按钮。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../lib/assets
 * exports: Header
 * notes: 品牌图标统一取自 public/yyc3-icons/web/favicon-64.png。
 */

import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  Languages,
} from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import { publicAsset } from '../../lib/assets';

export function Header() {
  const { locale, setLocale, t } = useI18n();

  return (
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
      <div
        className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg w-64"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <Search size={13} className="text-[#6B7094]" aria-hidden="true" />
        <span className="text-xs text-[#6B7094]">{t('header.searchPlaceholder')}</span>
        <kbd
          className="ml-auto text-[9px] text-[#6B7094] px-1.5 py-0.5 rounded"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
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
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#6366F1]" aria-hidden="true" />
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
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6366F1, #EC4899)' }}
          >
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
  );
}
