# Changelog / 变更日志

All notable changes to YYC3-SaaS-Website-Builder-Dashboard are documented in this file. / 本项目所有重要变更均记录于此文件。

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). / 格式遵循 Keep a Changelog，版本号遵循语义化版本。

## [1.1.0] - 2026-12-18

### Added / 新增

- 方案与报价单导出闭环：结构化方案对话框（`ProposalDialog`）、浏览器打印/另存 PDF、剪贴板复制、mailto 邮件草稿、打印样式 `src/styles/print.css` 与「启动项目」本地状态反馈
- 国际化扩展至 141 个词条键（中英严格对齐），新增 `proposal` 命名空间
- 模块化重构：`App.tsx` 由 1176 行降至 304 行，拆分 11 个 dashboard 组件并新增 `data/catalog.ts`、`lib/proposal.ts`、`lib/assets.ts`
- Vitest 5.1.2 + `@vitest/coverage-v8` 覆盖率门禁（25 项测试；语句/行 ≥70%，分支 ≥65%，函数 ≥57%）
- `scripts/check-headers.mjs` 标头门禁（93 个源码/脚本/配置文件）；全部源码、样式、配置与 48 个 UI 基础组件补齐 YYC³ 标头
- 行业对标与生产演进评估文档（0004）与第二轮会话日志
- 团队标规升级：`template_config.yaml` v4.0.0（对齐标头标尾与 front matter 字段顺序）、旧 `yanyu-cloud-logo.md` 升级为《YYC³ 团队通用-品牌图标规范》、任务提示词补齐标头标尾

### Changed / 变更

- 版本号升级至 1.1.0；合并 Dependabot #10（Radix 套件、Tailwind CSS 4.3.5、react-hook-form、tw-animate-css、oxfmt 等 35 项 minor/patch 更新）
- 升级 `lucide-react` 0.487.0 → 1.92.0、`vitest` 3.2.7 → 5.1.2
- `check:docs` 扩展为全量文档校验（51 篇、182+ 相对链接），`check:headers` 纳入 CI；CI 新增覆盖率与报告产物上传
- `.figma/backup/package.json` 重命名为 `package.json.bak`，避免 Dependabot 扫描备份清单

### Fixed / 修复

- 修复历史验收文档两处失效链接（外部目录链接与开发标准文件名）
- 修复文档校验脚本对代码块内页脚示例的误判
- 修复 `scripts/check-i18n-coverage.mjs` 命名空间白名单遗漏 `proposal`

### Removed / 移除

- 移除 14 个未使用运行时依赖：`@emotion/react`、`@emotion/styled`、`@mui/icons-material`、`@mui/material`、`@popperjs/core`、`canvas-confetti`、`date-fns`、`motion`、`react-dnd`、`react-dnd-html5-backend`、`react-popper`、`react-responsive-masonry`、`react-router`、`react-slick`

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
