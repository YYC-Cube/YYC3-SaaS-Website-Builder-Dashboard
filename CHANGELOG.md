# Changelog / 变更日志

All notable changes to YYC3-SaaS-Website-Builder-Dashboard are documented in this file. / 本项目所有重要变更均记录于此文件。

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). / 格式遵循 Keep a Changelog，版本号遵循语义化版本。

## [1.3.1] - 2026-12-18

### Fixed / 修复

- 修复 CI 工作流 `ci.yml` 重复 `jobs:` 定义导致的解析失败（workflow file issue），恢复 CI 门禁运行
- 修正 CodeQL Action 引用 SHA（`codeql-bundle-v2.27.7` 解析为真实提交），消除 "unable to resolve action" 失败

### Changed / 变更

- 回滚演练完成双向验证：不存在的 `v1.2.0` 标签被白名单拒绝；SHA `0bbc6db` 回滚重放成功（线上指纹回退后经 `v1.3.1` 重发恢复）
- 发现并记录 GitHub Pages 对同一 SHA 的重复 artifact 部署不更新服务端 index 的行为；恢复流程为「新提交 + 新 tag」重发（已沉淀至 0005 报告与第四轮日志）
- PR 标题门禁负向实测：PR #18（`bad title no type`）被 `PR title (Conventional Commits)` 判 FAILURE（探针已关闭删支）

## [1.3.0] - 2026-12-18

### Added / 新增

- 全链路生产闭环（`docs/00-…/0005` 评估报告 + 第四轮日志）：
  - 评审治理：Conventional Commits PR 标题检查（CI `lint-pr` 作业，Action SHA 固定）、PR 模板、CODEOWNERS、Bug/Feature Issue 模板
  - 集成测试：Playwright 1.66.1 E2E（`e2e/smoke.spec.ts` 10 用例，生产构建预览运行；独立 `e2e.yml` 作业含浏览器版本键缓存、workers:1、失败上传报告）
  - 安全扫描：CI `pnpm audit --prod` 门禁 + CodeQL 工作流（javascript-typescript，月度 + 变更）
  - 部署：`deploy.yml` — main → GitHub Pages staging Environment + 部署后 Lighthouse CI 断言（LCP ≤2500ms / CLS ≤0.1 / TBT ≤300ms error 级）；tag v\* → production Environment + 自动 GitHub Release；Pages 启用 workflow 构建模式（HTTPS 强制）
  - 监控告警：`uptime.yml` 每 30 分钟探测 5 关键路径，失败自动创建 `uptime-alert` Issue（去重）并在恢复时自动关闭
  - 故障回滚：`rollback.yml` 仅接受语义化标签或 40 位 SHA（白名单校验防 ref 注入），重建目标版本并重放 Pages 部署（v1.2.0 回滚演练通过）
  - RUM 桩：`src/app/lib/vitals.ts` 基于 web-vitals 6 动态加载（独立 chunk 9.6 KB / gzip 3.58 KB，仅生产且配置端点时启用），sendBeacon + fetch keepalive 双通道，静默降级
- `.gitignore` 增加 Playwright 测试产物与临时 Lighthouse 配置
- vitals 单测 5 项（jsdom + stubEnv PROD + mock web-vitals）

### Changed / 变更

- 版本号 1.3.0；`tsconfig.json` 纳入 e2e 与 playwright 配置的类型检查
- `check:headers` 范围扩展至 e2e 目录、playwright.config.ts 与全部工作流（107 个文件）
- 单元测试 55 项（新增 RUM 5 项）；覆盖率语句 88.14% / 分支 80.36% / 函数 85.33% / 行 90.78%

## [1.2.0] - 2026-12-18

### Added / 新增

- 响应式与移动端：`<1024px` 侧栏抽屉（菜单按钮 / 遮罩 / Esc 关闭 / 关闭按钮）、`<1280px` 单列堆叠、Header 小屏收敛；320–1440px 全视口无横向滚动
- 静态资源本地化：6 张行业主图转为 `public/yyc3-assets/hero-*.webp`（800×400，含显式宽高与 `decoding="async"`）；Plus Jakarta Sans 可变字体与 DM Mono 400/500 本地化为 3 个 WOFF2（`public/fonts/`），移除 Unsplash 与 Google Fonts 外链
- 无障碍加固：弱化文字色值由 `#6B7094`/`#4A4F6A` 提升至 `#8A90B3`/`#7E84A6`（对比度 ≥4.5）、`:focus-visible` 焦点样式、`prefers-reduced-motion`、跳过主内容链接、单一 `h1` + 预览标题 `h2`、方案对话框 Tab 焦点陷阱与关闭后焦点归还
- 自动化审计：`axe-core@4.14.1` 结构规则审计 + WCAG 对比度公式测试；jsdom + Testing Library + user-event DOM 交互测试（10 项）
- 资产完整性门禁：`scripts/check-assets.mjs` 校验 17 个图片/字体为真实二进制（PNG/WebP/WOFF2 魔数，拒绝 Git LFS 指针）；CI checkout 启用 `lfs: true` 并新增 `check:assets` 步骤
- Phase 1 商务闭环：多币种报价（INR/USD/EUR/CNY）与 50% 定金；配置 `localStorage` 持久化（`yyc3-dashboard:config`）、URL `?c=` 分享链接与恢复、重置配置；方案对话框新增「复制分享链接」
- 行业对标与收尾日志：`docs/logs/2026-12-18-全局收尾闭环-会话日志.md`

### Changed / 变更

- 版本号升级至 1.2.0；词条扩展至 155 键（中英严格对齐）
- 测试体系：8 个测试文件、50 项测试；覆盖率语句 88.15% / 分支 80.37% / 函数 84.82% / 行 90.57%；阈值提升至语句/行 ≥85%、分支 ≥75%、函数 ≥80%
- 构建产物：JS 240.67 KB（gzip 74.74 KB）、CSS 96.75 KB（gzip 15.70 KB）；子路径构建（`FIGMA_PUBLIC_URL`）下字体/图标路径正确带前缀
- README、CHANGELOG、SECURITY、ATTRIBUTIONS 与 0003/0004/0303/0306/0401/0501/0701 文档同步 1.2.0 能力与隐私边界

### Fixed / 修复

- 修复弱对比度文字在深色背景不满足 WCAG AA 的问题
- 修复方案对话框缺少焦点陷阱与移动端溢出隐患
- 修复报价面板缺少定金展示行的问题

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
