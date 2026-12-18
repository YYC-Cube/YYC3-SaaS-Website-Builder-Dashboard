/**
 * file: playwright.config.ts
 * description: Playwright E2E 测试配置 — 生产构建预览服务器与稳定执行策略
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[e2e],[config],[playwright]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 以 vite preview 托管生产构建，运行跨视口冒烟与关键链路 E2E。
 *
 * details:
 * - CI 下 workers=1 保证稳定；失败重试 2 次
 * - 单一 Chromium 规范渲染环境（视觉回归后续引入时统一 Linux 基线）
 * - expect 超时 10s；测试 60s；忽略 HTTPS 证书错误以兼容自托管预览
 *
 * dependencies: @playwright/test
 * exports: default config
 * notes: 用例运行于生产构建（非 dev），对齐 Lighthouse 审计口径。
 */

import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.E2E_PORT || 4173)

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: process.env.CI ? 1 : undefined,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['list']] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: `pnpm exec vite preview --config vite.figma.config.ts --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
