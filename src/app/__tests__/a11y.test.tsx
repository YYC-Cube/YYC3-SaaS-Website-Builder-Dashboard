// @vitest-environment jsdom
/**
 * file: a11y.test.tsx
 * description: 无障碍自动化审计 — axe-core 结构规则 + 调色板对比度校验
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[a11y],[axe]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染主界面并运行 axe-core（关闭依赖真实布局的 color-contrast 规则），同时用 WCAG 公式校验关键文字颜色对比度。
 *
 * dependencies: vitest, axe-core, @testing-library/react, ../App, ../context/I18nContext
 * exports: 无
 * notes: 颜色对比度由本测试独立计算，避免 jsdom 无布局导致的误报。
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import axe from 'axe-core';
import App from '../App';
import { I18nProvider } from '../context/I18nContext';

function relativeLuminance(hex: string): number {
  const channels = hex
    .replace('#', '')
    .match(/../g)!
    .map((part) => parseInt(part, 16) / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  cleanup();
});

describe('accessibility', () => {
  it('has no axe-core structural violations on the default view', async () => {
    const { container } = render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    const results = await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    });
    const messages = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.map((node) => node.target.join(' ')),
    }));
    expect(messages).toEqual([]);
  });

  it('keeps muted text colors at WCAG AA contrast on dark surfaces', () => {
    expect(contrastRatio('#8A90B3', '#0A0C13')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#8A90B3', '#13151F')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#7E84A6', '#13151F')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#9DA3C0', '#13151F')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#C5C8D8', '#13151F')).toBeGreaterThanOrEqual(4.5);
  });

  it('exposes skip link, main landmark and skip-to-content target', () => {
    render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    );
    const skipLink = document.querySelector('a[href="#main-content"]');
    expect(skipLink?.textContent).toBe('跳到主内容');
    expect(document.getElementById('main-content')?.tagName).toBe('MAIN');
    expect(document.querySelectorAll('h1')).toHaveLength(1);
  });
});
