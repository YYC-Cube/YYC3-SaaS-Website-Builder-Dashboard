/**
 * file: vitest.config.ts
 * description: Vitest 测试配置 — 路径别名、测试文件范围与 V8 覆盖率门禁
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[config],[coverage]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 配置 Node 测试环境、测试文件匹配规则与覆盖率统计范围/阈值。
 *
 * details:
 * - 覆盖率提供者使用 @vitest/coverage-v8，输出 text 与 lcov 报告
 * - 排除测试文件、词条数据与第三方 shadcn UI 基础库
 * - 阈值：语句/行 ≥85%、分支 ≥75%、函数 ≥80%（DOM 交互测试与 axe 审计纳入后设定）
 *
 * dependencies: vitest, @vitest/coverage-v8
 * exports: default config
 * notes: CI 通过 pnpm run test:coverage 执行覆盖率门禁。
 */

import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', "json-summary"],
      reportsDirectory: 'coverage',
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/__tests__/**',
        'src/i18n/locales/**',
        'src/app/components/ui/**',
        'src/app/components/figma/**',
        'src/vite-env.d.ts',
      ],
      thresholds: {
        lines: 85,
        functions: 80,
        statements: 85,
        branches: 75,
      },
    },
  },
})
