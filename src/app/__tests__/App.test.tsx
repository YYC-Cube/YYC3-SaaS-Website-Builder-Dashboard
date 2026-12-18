/**
 * file: App.test.tsx
 * description: 主界面服务端渲染冒烟测试 — 校验默认中文、品牌图标与报价统计
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[app],[smoke]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 使用 react-dom/server 验证 App 默认中文渲染、YYC³ 图标引用与报价结果。
 *
 * dependencies: vitest, react-dom/server, react, ../App, ../context/I18nContext
 * exports: 无
 * notes: 不依赖 jsdom，验证首屏静态结构；交互切换由 i18n 引擎单测覆盖。
 */

import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../App';
import { I18nProvider } from '../context/I18nContext';

const html = renderToStaticMarkup(
  <I18nProvider>
    <App />
  </I18nProvider>,
);

describe('App (default zh-CN render)', () => {
  it('renders Chinese UI copy by default', () => {
    expect(html).toContain('智能建站工作台');
    expect(html).toContain('实时预览');
    expect(html).toContain('项目周期');
    expect(html).toContain('套餐报价');
    expect(html).toContain('已完成项目');
  });

  it('uses YYC³ brand icon and removes legacy SiteForge branding', () => {
    expect(html).toContain('yyc3-icons/web/favicon-64.png');
    expect(html).toContain('YYC³');
    expect(html).not.toContain('SiteForge');
    expect(html).not.toContain('siteforge');
  });

  it('renders the default quote (base ₹15,000 + WhatsApp ₹2,000 + SEO ₹6,000)', () => {
    expect(html).toContain('₹23,000');
    expect(html).toContain('11 天');
    expect(html).toContain('3 个页面 · 2 项功能');
  });

  it('exposes accessible pressed states for toggles and language switcher', () => {
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-label="界面语言"');
    expect(html).toContain('aria-label="通知"');
  });
});
