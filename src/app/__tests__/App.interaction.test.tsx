// @vitest-environment jsdom
/**
 * file: App.interaction.test.tsx
 * description: 主界面 DOM 交互测试 — 配置联动、语言持久化、取色、方案导出、抽屉与币种
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[interaction],[jsdom]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 使用 Testing Library + user-event 在 jsdom 中验证用户操作链路。
 *
 * details:
 * - 每个用例清空 localStorage 与 URL 查询参数
 * - 剪贴板与 window.print 使用 mock 断言调用
 *
 * dependencies: vitest, @testing-library/react, @testing-library/user-event, ../App, ../context/I18nContext, ../lib/preferences
 * exports: 无
 * notes: 文件首行指定 jsdom 环境；纯逻辑测试仍运行于 node 环境。
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { I18nProvider } from '../context/I18nContext';
import {
  CONFIG_STORAGE_KEY,
  DEFAULT_CONFIG,
  encodeConfig,
} from '../lib/preferences';

const writeText = vi.fn<(text: string) => Promise<void>>();

function renderApp() {
  const user = userEvent.setup({ writeToClipboard: false });
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText },
    configurable: true,
  });
  return {
    user,
    ...render(
      <I18nProvider>
        <App />
      </I18nProvider>,
    ),
  };
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
  writeText.mockReset();
  writeText.mockResolvedValue(undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('App interactions', () => {
  it('updates preview, quote and persisted config when options change', async () => {
    const { user } = renderApp();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('YYC³');

    await user.click(screen.getByRole('button', { name: '选择行业：酒店' }));
    expect(screen.getByRole('heading', { level: 2, name: '奢华与舒适在此相遇' })).toBeTruthy();

    await user.click(screen.getByRole('button', { name: '切换功能：智能问答机器人' }));
    expect(document.body.textContent).toContain('₹38,000');

    await user.click(screen.getByRole('button', { name: '切换页面：博客' }));
    expect(document.body.textContent).toContain('₹41,000');
    expect(document.body.textContent).toContain('4 个页面 · 3 项功能');

    const stored = JSON.parse(window.localStorage.getItem(CONFIG_STORAGE_KEY) ?? '{}');
    expect(stored.industry).toBe('Hotel');
    expect(stored.pages).toContain('Blog');
    expect(stored.features).toContain('Chatbot');
  });

  it('switches language, persists locale and restores Chinese', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: '切换为英文' }));
    expect(document.body.textContent).toContain('Generate Proposal');
    expect(window.localStorage.getItem('yyc3-dashboard:locale')).toBe('en');

    await user.click(screen.getByRole('button', { name: 'Switch to Chinese' }));
    expect(document.body.textContent).toContain('生成方案');
    expect(window.localStorage.getItem('yyc3-dashboard:locale')).toBe('zh-CN');
  });

  it('applies custom color to the live preview', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: '选择配色主题：自定义品牌' }));
    const colorInput = document.querySelector('input[type="color"]') as HTMLInputElement;
    expect(colorInput).toBeTruthy();
    fireEvent.change(colorInput, { target: { value: '#FF3366' } });

    const cta = screen.getByRole('button', { name: '预约挂号' });
    expect(cta.style.background).toMatch(/#ff3366|rgb\(255,\s*51,\s*102\)/i);
  });

  it('opens proposal dialog with totals, copy, share link, mailto and close', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: /生成方案/ }));
    const dialog = screen.getByRole('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(within(dialog).getByText('网站搭建方案与报价单')).toBeTruthy();
    expect(dialog.textContent).toContain('₹23,000');
    expect(dialog.textContent).toContain('定金（50%）');
    expect(dialog.textContent).toContain('₹11,500');

    await user.click(within(dialog).getByRole('button', { name: '复制报价文本' }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('网站搭建方案与报价单'));
    expect(within(dialog).getByRole('status').textContent).toBe('已复制到剪贴板');

    await user.click(within(dialog).getByRole('button', { name: '复制分享链接' }));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining('?c='));
    expect(within(dialog).getByRole('status').textContent).toBe('分享链接已复制');

    const mailLink = within(dialog).getByRole('link', { name: '通过邮件发送' });
    expect(mailLink.getAttribute('href')).toMatch(/^mailto:\?subject=/);

    await user.click(within(dialog).getByRole('button', { name: '关闭' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('triggers print when downloading PDF and closes with Escape', async () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined);
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: /下载 PDF/ }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    await waitFor(() => expect(printSpy).toHaveBeenCalledTimes(1), { timeout: 1000 });
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('marks the project as started from toolbar and pricing panel', async () => {
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: /启动项目/ }));
    expect(document.body.textContent).toContain('项目已标记为启动（本地演示状态）');
    expect(screen.getAllByRole('button', { name: /项目已启动/ }).length).toBeGreaterThan(0);
  });

  it('opens and closes the mobile configuration drawer', async () => {
    const { user } = renderApp();
    const toggle = screen.getByRole('button', { name: '打开配置面板' });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    await user.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    await user.keyboard('{Escape}');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('changes quote currency and persists it', async () => {
    const { user } = renderApp();
    const select = screen.getByRole('combobox', { name: '报价币种' });
    await user.selectOptions(select, 'USD');
    expect(document.body.textContent).toContain('$274');
    expect(document.body.textContent).toContain('$137');
    const stored = JSON.parse(window.localStorage.getItem(CONFIG_STORAGE_KEY) ?? '{}');
    expect(stored.currency).toBe('USD');
  });

  it('restores configuration from a share URL and resets it', async () => {
    const shared = encodeConfig({
      ...DEFAULT_CONFIG,
      industry: 'Hotel',
      currency: 'EUR',
      pages: ['Home', 'Contact'],
      features: ['SEO'],
    });
    window.history.replaceState(null, '', `/?c=${shared}`);
    const { user } = renderApp();

    expect(screen.getByRole('heading', { level: 2, name: '奢华与舒适在此相遇' })).toBeTruthy();
    expect((screen.getByRole('combobox', { name: '报价币种' }) as HTMLSelectElement).value).toBe('EUR');
    expect(document.body.textContent).toContain('€228');

    await user.click(screen.getByRole('button', { name: '重置配置' }));
    expect(screen.getByRole('heading', { level: 2, name: '值得信赖的专业医疗' })).toBeTruthy();
    expect((screen.getByRole('combobox', { name: '报价币种' }) as HTMLSelectElement).value).toBe('INR');
    expect(window.location.search).toBe('');
    const stored = JSON.parse(window.localStorage.getItem(CONFIG_STORAGE_KEY) ?? '{}');
    expect(stored.pages).toEqual(['Home', 'About', 'Services']);
  });

  it('shows copy failure feedback when clipboard is unavailable', async () => {
    writeText.mockRejectedValueOnce(new Error('denied'));
    const { user } = renderApp();
    await user.click(screen.getByRole('button', { name: /生成方案/ }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: '复制报价文本' }));
    expect(within(dialog).getByRole('status').textContent).toBe('复制失败，请手动选择文本复制');

    writeText.mockRejectedValueOnce(new Error('denied'));
    await user.click(within(dialog).getByRole('button', { name: '复制分享链接' }));
    expect(within(dialog).getByRole('status').textContent).toBe('复制链接失败，请手动复制地址栏链接');
  });
});
