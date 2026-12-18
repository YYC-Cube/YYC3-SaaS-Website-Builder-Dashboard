# Changelog / 变更日志

All notable changes to YYC3-SaaS-Website-Builder-Dashboard are documented in this file. / 本项目所有重要变更均记录于此文件。

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). / 格式遵循 Keep a Changelog，版本号遵循语义化版本。

## [1.0.0] - 2026-12-18

### Added / 新增

- 双语国际化（`@yyc3/i18n-core` 3.6.1）：默认简体中文，支持中文 / English 切换并持久化至 `localStorage`
- 全端品牌图标接入：`index.html` favicon / apple-touch-icon / Web App Manifest 与页面头部品牌标识统一使用 `public/yyc3-icons`
- 报价与工期纯函数模块 `src/app/lib/pricing.ts` 与 Vitest 单元测试
- 质量门禁脚本：`scripts/check-i18n-coverage.mjs`、`scripts/check-docs.mjs`
- GitHub Actions CI 流水线（类型检查、i18n 校验、文档校验、单元测试、生产构建）
- 双语 README、开发者文档体系、MIT LICENSE、CODE_OF_CONDUCT、CONTRIBUTING、SECURITY
- 全量交互可访问性属性（`aria-pressed` / `aria-expanded` / `aria-label`）与 `type="button"`

### Fixed / 修复

- 修复 `TemplateThumbnail` 使用无效样式属性 `ringColor` 的问题
- 修复自定义配色选择后预览与标签未应用自定义颜色的问题
- 修复 `package.json` 包名仍为 `@figma/my-make-file` 的项目标识问题
- 修复 `AGENTS.md` 指向已删除文件 `guidelines/Guidelines.md` 的失效链接
- 修复 Dependabot 因 `.figma/backup` 子目录触发 pnpm workspace 报错的配置问题（限定更新根目录）

## [0.0.1] - 2026-12-17

### Added / 新增

- Figma Make 导出的 SaaS Website Builder Dashboard 初始工程（React 18 + Vite 6 + Tailwind CSS 4）
