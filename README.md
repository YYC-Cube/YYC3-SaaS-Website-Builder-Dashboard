# YYC³ SaaS 智能建站工作台

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

<!-- 徽章分组：项目状态 / 技术栈 / 社区与文档 -->

[![CI](https://github.com/YYC-Cube/YYC3-SaaS-Website-Builder-Dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-SaaS-Website-Builder-Dashboard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.3.1-green.svg)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-10.27.0-F9AD00?logo=pnpm&logoColor=white)](https://pnpm.io)
[![i18n](https://img.shields.io/badge/i18n-@yyc3/i18n--core_3.6.1-blueviolet?logo=translate&logoColor=white)](https://www.npmjs.com/package/@yyc3/i18n-core)
[![Language](https://img.shields.io/badge/language-zh--CN_%7C_en-brightgreen?logo=googletranslate&logoColor=white)](#)

[![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.4-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vitest](https://img.shields.io/badge/tested_with-Vitest_5.1-6e9f18?logo=vitest&logoColor=white)](https://vitest.dev)
[![Coverage](https://img.shields.io/badge/coverage-gated_lines_%E2%89%A585%25-6e9f18?logo=vitest&logoColor=white)](docs/04-YYC3-项目测试-审核阶段/0401-YYC3-项目测试-测试策略与质量门禁.md)

[![Docs](https://img.shields.io/badge/docs-YYC%C2%B3_Standard-9a70ff?logo=readthedocs&logoColor=white)](docs/README.md)
[![Contributing](https://img.shields.io/badge/contributions-welcome-ff69b4?logo=github&logoColor=white)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-Contributor_Covenant_2.1-blue?logo=opencollective&logoColor=white)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-critical?logo=ossec&logoColor=white)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-90%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

面向代理机构与销售团队的 SaaS 网站搭建工作台（社区版）：按行业选择模板、配色主题、页面与功能，实时预览生成的站点效果，并即时计算报价、交付工期与项目阶段，用于生成方案与报价单。

基于 **React 18 + Vite 6 + TypeScript 5.9 + Tailwind CSS 4**，接入 **@yyc3/i18n-core** 实现中文 / English 双语全局覆盖，由 **YYC³ Team** · YYC³（YanYuCloudCube™）开发。

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **行业与模板配置**：6 个行业（医生、顺势疗法、学校、酒店、房地产、餐厅）与 6 套模板，切换模板自动联动行业
- **配色主题**：5 套预设主题 + 自定义取色器，预览主色、导航条与配置标签同步更新
- **页面与功能勾选**：6 个页面与 7 项功能（WhatsApp 集成、预约系统、支付网关、在线客服、智能问答机器人、SEO、AEO）
- **实时预览**：桌面端 / 移动端（375×667 设备框）两种模式，行业主视觉、文案与 CTA 本地化
- **报价与工期**：基础价 ₹15,000（含 3 页、7 天）+ 额外页面 ₹3,000/页 + 功能加价/加期；自动判定入门版 / 专业版 / 企业版并拆分四阶段时间线
- **方案与报价闭环**：基于当前配置生成结构化方案与报价单，支持打印/另存 PDF、复制纯文本、复制分享链接、mailto 邮件草稿与「启动项目」状态反馈
  - **多币种与定金**：支持 INR / USD / EUR / CNY 实时换算，报价含 50% 定金；配置自动持久化到 `localStorage`，可通过 `?c=` 分享链接恢复，一键重置
- **响应式与移动端**：`<1024px` 侧栏变为抽屉（菜单按钮 + 遮罩 + Esc 关闭），`<1280px` 主区域单列堆叠，320–1440px 无横向滚动
- **双语国际化**：默认简体中文，可切换 English，语种偏好持久化到 `localStorage`，155 个词条键中英严格对齐
- **模块化架构**：`App.tsx` 约 390 行仅保留状态编排，11 个 dashboard 组件 + `data/catalog.ts` + `lib/{pricing,proposal,preferences,assets}.ts`
- **本地化资源**：6 张行业主图为本地 WebP（800×400），Plus Jakarta Sans / DM Mono 为本地 WOFF2，运行时无第三方网络请求
- **品牌一致性**：全端 favicon / apple-touch-icon / Web App Manifest / 页面头部统一使用 `public/yyc3-icons`
- **全链路生产闭环**：PR 语义化标题检查 + CODEOWNERS 评审 → 构建 → 55 项单测（覆盖率 ≥85/80/75/85）→ Playwright E2E 10 用例（生产构建）→ pnpm audit + CodeQL + Dependabot 安全三层 → GitHub Pages 预发 + Lighthouse CI 断言 → tag 发版自动 Release → 30 分钟级可用性监控（Issue 告警闭环）→ 标签/SHA 白名单回滚
- **质量保障**：TypeScript 严格模式、Vitest 5 + 覆盖率门禁（55 项）、axe-core 无障碍审计、DOM 交互测试、i18n/文档/标头/资产校验、GitHub Actions CI
- **本地优先**：无账号、无上传、无追踪；配置保存在 `localStorage`，分享链接仅编码非敏感配置；RUM（web-vitals）为可选动态加载，仅上报指标数值

## 快速开始

环境要求：Node.js 22、pnpm 10.27.0（见 `.mise.toml` 与 `packageManager`）。

```bash
git clone git@github.com:YYC-Cube/YYC3-SaaS-Website-Builder-Dashboard.git
cd YYC3-SaaS-Website-Builder-Dashboard
pnpm install
pnpm run dev        # http://localhost:8443
```

完整验证套件：

```bash
pnpm run typecheck     # TypeScript 严格模式
pnpm run check:i18n    # 中英词条键 / 占位符 / 源码引用一致性
pnpm run check:docs    # 全部文档元数据、标头标尾与相对链接
pnpm run check:headers # 源码 / 脚本 / 配置 YYC³ 标头
pnpm run check:assets  # 图片/字体完整性（非 LFS 指针）
pnpm run test:coverage # Vitest 单元测试 + V8 覆盖率门禁
pnpm run e2e           # 生产构建 + Playwright 集成测试
pnpm run build         # 生产构建，产物输出至 dist/
pnpm run preview       # 本地预览构建产物
```

| 脚本 | 说明 |
| ---- | ---- |
| `dev` / `preview` | 使用 `vite.figma.config.ts` 启动开发 / 预览服务器（`PORT`，默认 `8443`） |
| `build` | 生产构建，读取 `.figma/make/site.json` 注入站点元信息 |
| `typecheck` | `tsc --noEmit` |
| `check:i18n` | 运行 `scripts/check-i18n-coverage.mjs` |
| `check:docs` | 运行 `scripts/check-docs.mjs`（全量文档 + 相对链接） |
| `check:headers` | 运行 `scripts/check-headers.mjs`（源码/脚本/配置标头） |
| `test` / `test:coverage` | `vitest run` / 带 V8 覆盖率门禁（55 项） |
| `e2e` / `e2e:ui` | `vite build` + `playwright test` / 交互调试模式 |
| `format` | `oxfmt` 格式化 |

## 架构可视化

### 系统架构图

```mermaid
flowchart LR
    subgraph Entry["入口层"]
        HTML["index.html<br/>lang=zh-CN · yyc3-icons favicon · manifest"]
        MAIN["src/main.tsx"]
    end

    subgraph I18n["国际化层 · @yyc3/i18n-core/browser"]
        ENGINE["I18nEngine 单例<br/>默认 zh-CN · 回退 en"]
        CTX["I18nProvider / useI18n<br/>localStorage 持久化"]
        ZH["locales/zh-CN.ts<br/>155 keys"]
        EN["locales/en-US.ts<br/>155 keys"]
    end

    subgraph View["视图层 · App.tsx"]
        HEADER["Header<br/>YYC³ 图标 · 语言切换"]
        SIDEBAR["Sidebar<br/>行业 / 模板 / 配色 / 页面 / 功能"]
        PREVIEW["WebsitePreview<br/>桌面 / 移动端"]
        PANELS["Timeline · Pricing · Stats · ProposalDialog"]
    end

    subgraph Domain["领域层"]
        PRICING["lib/pricing.ts<br/>calculateQuote 纯函数"]
        PROPOSAL["lib/proposal.ts<br/>buildProposal 纯函数"]
        ICONS["public/yyc3-icons<br/>全端品牌图标"]
    end

    HTML --> MAIN --> CTX
    CTX --> ENGINE
    ENGINE --> ZH & EN
    MAIN --> View
    HEADER --> CTX
    SIDEBAR --> PRICING
    PRICING --> PREVIEW & PANELS
    HEADER --> ICONS
```

### 交互时序图

```mermaid
sequenceDiagram
    actor User as 用户
    participant Sidebar as 配置侧栏
    participant State as App 状态
    participant Pricing as calculateQuote
    participant Preview as 实时预览
    participant Panels as 时间线 / 报价
    participant I18n as I18nProvider

    User->>Sidebar: 选择行业 / 模板 / 配色 / 页面 / 功能
    Sidebar->>State: 更新 selected* 状态
    State->>Pricing: pagesCount + features
    Pricing-->>State: totalPrice / totalDays / tier / timeline
    State->>Preview: 行业、主题、自定义色、页面、设备模式
    State->>Panels: 报价明细、档位与阶段进度
    User->>I18n: 点击 中文 / EN
    I18n->>I18n: engine.setLocale + localStorage 写入
    I18n->>State: 触发重渲染，全量文案切换
```

### 模块依赖图

```mermaid
flowchart TD
    MAIN["src/main.tsx"] --> PROVIDER["I18nProvider<br/>src/app/context/I18nContext.tsx"]
    PROVIDER --> APP["App<br/>src/app/App.tsx"]
    APP --> DASH["components/dashboard/<br/>11 个视图组件"]
    APP --> CATALOG["data/catalog.ts<br/>领域目录与词条键映射"]
    APP --> PRICING["lib/pricing.ts<br/>calculateQuote"]
    APP --> PROPOSAL["lib/proposal.ts<br/>buildProposal"]
    PROPOSAL --> DIALOG["ProposalDialog.tsx<br/>打印 PDF / 复制 / 邮件"]
    APP --> I18N["i18n/index.ts<br/>I18nEngine 单例"]
    I18N --> ZH["locales/zh-CN.ts"]
    I18N --> EN["locales/en-US.ts"]
    APP --> UI["components/ui/<br/>48 个 shadcn 风格组件"]
    APP --> ICONS["public/yyc3-icons/<br/>favicon-64.png"]
    PRICING --> TESTS["__tests__/pricing.test.ts"]
    PROPOSAL --> PROPOSAL_TESTS["__tests__/proposal.test.ts"]
```

### 模块职责

| 模块 | 路径 | 职责 |
| ---- | ---- | ---- |
| 入口 | `index.html`、`src/main.tsx` | 页面壳、品牌图标、挂载 `I18nProvider` 与 `App` |
| 主界面 | `src/app/App.tsx` | 状态编排、持久化、分享与布局组合（约 390 行） |
| 视图组件 | `src/app/components/dashboard/` | Header、Sidebar、PreviewToolbar、WebsitePreview、TimelinePanel、PricingPanel、StatsGrid、ConfigurationSummary、ProposalDialog 等 11 个组件 |
| 领域目录 | `src/app/data/catalog.ts` | 行业 / 模板 / 配色 / 页面 / 功能 / 统计目录与本地化键映射 |
| 国际化 | `src/i18n/`、`src/app/context/I18nContext.tsx` | 引擎单例、141 键词条表、语种切换与持久化 |
| 计价逻辑 | `src/app/lib/pricing.ts` | 报价、工期、档位与时间线纯函数（单测覆盖） |
| 方案生成 | `src/app/lib/proposal.ts` | 结构化方案文档、纯文本摘要与 mailto 链接纯函数（单测覆盖） |
| 偏好与分享 | `src/app/lib/preferences.ts` | 配置默认值、校验清洗、localStorage 持久化与 URL 分享编解码（单测覆盖） |
| 基础 UI | `src/app/components/ui/` | shadcn 风格基础组件库（可复用） |
| 品牌资源 | `public/yyc3-icons/`、`public/manifest.webmanifest` | 全端图标与 PWA 清单 |

### 项目结构

```text
.
├── .github/
│   ├── dependabot.yml              # 仅扫描根 workspace 的依赖更新
│   └── workflows/ci.yml            # 类型 / i18n / 文档 / 测试 / 构建门禁
├── .figma/                         # Figma Make 配置与站点元信息
├── docs/                           # 项目文档、团队标规与指南、会话日志
├── public/
│   ├── yyc3-family.png             # README 顶图（1800×450 原尺寸）
│   ├── manifest.webmanifest        # PWA 清单
│   ├── yyc3-assets/                # 本地化行业主图（WebP 800×400）
│   ├── fonts/                      # 本地化字体（WOFF2，SIL OFL 1.1）
│   └── yyc3-icons/                 # 全端品牌图标
├── scripts/
│   ├── check-docs.mjs
│   ├── check-headers.mjs
│   └── check-i18n-coverage.mjs
├── src/
│   ├── main.tsx
│   ├── app/
│   │   ├── App.tsx                     # 状态编排、持久化与布局组合（约 390 行）
│   │   ├── context/I18nContext.tsx
│   │   ├── data/catalog.ts             # 领域目录与词条键映射
│   │   ├── lib/{pricing,proposal,preferences,assets}.ts
│   │   ├── components/dashboard/       # 11 个业务视图组件
│   │   └── components/{ui,figma}/
│   ├── i18n/{index.ts,locales/}
│   └── styles/                         # 含 print.css 打印样式
├── index.html
├── package.json / pnpm-lock.yaml
├── vite.config.ts / vite.figma.config.ts
└── vitest.config.ts / tsconfig.json
```

### 品牌图标展示架构

| 平台 | 资源目录 | 典型尺寸 | 使用位置 |
| ---- | ---- | ---- | ---- |
| Web | `public/yyc3-icons/web/` | 16 / 32 / 48 / 64 / 128 / 180 / 192 / 256 / 512 | `index.html` favicon 与 apple-touch-icon、`manifest.webmanifest`、页面头部 `favicon-64.png` |
| Android | `public/yyc3-icons/android/` | mipmap ldpi–xxxhdpi、playstore-icon | 原生打包 / 应用商店 |
| iOS | `public/yyc3-icons/ios/AppIcon.appiconset/` | 20–1024 多倍图 | iOS 主屏图标 |
| macOS | `public/yyc3-icons/macos/AppIcon.iconset/` | 16–512（@2x） | 桌面端封装 |
| watchOS / tvOS | `public/yyc3-icons/{watchos,tvos}/` | 手表 / 电视多尺寸 | 可穿戴与电视端封装 |
| Windows | `public/yyc3-icons/windows/` | 16–256 | 桌面端快捷方式 |
| README 顶图 | `public/yyc3-family.png` | 1800×450 | 本文档顶部（原尺寸展示，不指定宽度） |

## 国际化（i18n）

- 依赖：`@yyc3/i18n-core@3.6.1`（从 `/browser` 子路径导入，避免 Node 内置模块进入浏览器构建）
- 默认语种：`zh-CN`；支持 `zh-CN` / `en`；回退语种：`en`
- 词条：`src/i18n/locales/zh-CN.ts` 与 `en-US.ts` 各 155 个键，按界面区域划分命名空间，支持 `{placeholder}` 插值
- 状态：`I18nProvider` 暴露 `useI18n()` → `{ locale, t, setLocale, isZh }`；语种写入 `localStorage['yyc3-dashboard:locale']` 并同步 `<html lang>`
- 校验：`pnpm run check:i18n` 校验键一致、占位符一致、源码引用存在与硬编码提示

新增文案时请同时修改两份词条文件，并在组件中通过 `t('命名空间.键')` 引用，禁止在 JSX 中硬编码界面文案。

## 徽章体系说明

| 分组 | 徽章 | 数据口径 / 链接 |
| ---- | ---- | ---- |
| 项目状态 | CI、License、Version、pnpm、i18n、Language | CI 取自 `main` 分支 `ci.yml` 最近一次运行结论；许可证指向 `LICENSE`；版本指向 `package.json`；i18n 指向 npm 包页面 |
| 技术栈与质量 | React、Vite、TypeScript、Tailwind CSS、Vitest、Coverage | 版本对应 `package.json`；Coverage 为门禁口径（语句/行 ≥85%、分支 ≥75%、函数 ≥80%），非线上实测覆盖率，链接指向测试策略文档 |
| 社区与文档 | Docs、Contributing、Code of Conduct、Security Policy | 分别指向 `docs/README.md`、`CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md` |

> 所有徽章链接均为仓库相对文件或可访问的公开页面；Coverage 徽章明确标注门禁阈值口径，其余徽章均为可核实的版本、状态或链接。

## 文档导航

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-saas-website-builder-dashboard/README.md) · [架构说明](./docs/yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-架构说明.md) · [快速开始与构建测试](./docs/yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| ---- | ---- |
| [docs/README.md](docs/README.md) | 项目文档总索引与质量门禁 |
| [文档架构导航](docs/00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md) | 目录职责、角色阅读路径与维护规则 |
| [全景审核总结报告](docs/00-YYC3-项目总览-目录索引/0002-YYC3-项目总览-全景审核总结报告.md) | 全局扫描、问题修复、远程 CI 衔接与测试结果 |
| [改进建议文档](docs/00-YYC3-项目总览-目录索引/0003-YYC3-项目总览-改进建议文档.md) | 按优先级排列的后续改进项 |
| [行业对标与生产演进评估](docs/00-YYC3-项目总览-目录索引/0004-YYC3-项目总览-行业对标与生产演进评估.md) | 2026 同类产品对标、社区数据、生产闭环与三阶段演进路线 |
| [生产闭环实施总结与评估报告](docs/00-YYC3-项目总览-目录索引/0005-YYC3-项目总览-生产闭环实施总结与评估报告.md) | 提交→评审→构建→测试→安全→预发→发布→监控→回滚全链路实施评估 |
| [快速开始](docs/03-YYC3-项目开发-实施阶段/0301-YYC3-项目开发-快速开始.md) | 环境、安装、启动与首轮验证 |
| [环境配置](docs/03-YYC3-项目开发-实施阶段/0302-YYC3-项目开发-环境配置.md) | 工具链、npm 源、环境变量与构建配置 |
| [项目结构与架构说明](docs/03-YYC3-项目开发-实施阶段/0303-YYC3-项目开发-项目结构与架构说明.md) | 架构图、数据流、计价口径与 i18n/图标链路 |
| [开发规范](docs/03-YYC3-项目开发-实施阶段/0304-YYC3-项目开发-开发规范.md) | 代码、i18n、品牌图标、测试与文档规范 |
| [调试与常见问题](docs/03-YYC3-项目开发-实施阶段/0305-YYC3-项目开发-调试与常见问题.md) | 本地调试与 10 类高频问题 |
| [组件与接口说明](docs/03-YYC3-项目开发-实施阶段/0306-YYC3-项目开发-组件与接口说明.md) | Props、领域类型、报价与 i18n 契约 |
| [测试策略与质量门禁](docs/04-YYC3-项目测试-审核阶段/0401-YYC3-项目测试-测试策略与质量门禁.md) | 单测分层、CI 门禁与手工验收清单 |
| [构建发布与 CI 运维](docs/05-YYC3-项目部署-文档闭环/0501-YYC3-项目部署-构建发布与CI运维.md) | 构建、部署、Dependabot 修复、发布与回滚 |
| [安全政策与合规清单](docs/07-YYC3-项目合规-安全保障/0701-YYC3-项目合规-安全政策与合规清单.md) | 安全设计、隐私边界与开源合规核查 |
| [会话日志（首次全局审核）](docs/logs/2026-12-18-全局审核与CI修复-会话日志.md) | 2026-12-18 全局审核与 CI 修复留痕 |
| [会话日志（遗留闭环与行业对标）](docs/logs/2026-12-18-遗留闭环与行业对标-会话日志.md) | 依赖治理、功能闭环、标头标尾统一与行业对标留痕 |
| [会话日志（全局收尾闭环）](docs/logs/2026-12-18-全局收尾闭环-会话日志.md) | 响应式、资源本地化、无障碍、交互测试与 Phase 1 收尾留痕 |
| [会话日志（生产闭环实施）](docs/logs/2026-12-18-生产闭环实施-会话日志.md) | 全链路生产闭环实施与远程验证留痕 |
| [CHANGELOG.md](CHANGELOG.md) | 版本变更记录 |

## 贡献指南

欢迎提交 issue 与 pull request。参与前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)；提交代码前请运行完整质量门禁。安全漏洞请勿公开提交 issue，请按 [SECURITY.md](SECURITY.md) 私下报告。

## 安全与隐私

- 纯前端演示应用：无账号、无后端、无上传、无追踪，配置与报价数据留在浏览器内
- 仅 `localStorage` 保存语种偏好（`yyc3-dashboard:locale`）
- 运行时无第三方网络请求：行业主图（`public/yyc3-assets`，WebP）与字体（`public/fonts`，WOFF2）均已本地化
- 配置保存于 `localStorage`（`yyc3-dashboard:config`），分享链接仅将非敏感配置编码到 URL `?c=` 参数，不上传服务器；详见 [SECURITY.md](SECURITY.md) 与 [安全合规清单](docs/07-YYC3-项目合规-安全保障/0701-YYC3-项目合规-安全政策与合规清单.md)

## 许可证

[MIT](LICENSE) © 2026 YYC³ Team · YanYuCloudCube™（YYC³）

第三方组件与素材署名见 [ATTRIBUTIONS.md](ATTRIBUTIONS.md)。

---

## English

# YYC³ SaaS Website Builder Dashboard

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · Registered Trademark）
> _Words Initiate Quadrants, Language Serves as Core for Future_
> _All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_

**English** | [中文](#yyc³-saas-智能建站工作台)

A community edition SaaS website builder workbench for agencies and sales teams: pick an industry, template, color theme, pages and features, preview the generated site live, and get an instant quote, delivery timeline and project phases for proposals.

Built with **React 18 + Vite 6 + TypeScript 5.9 + Tailwind CSS 4**, powered by **@yyc3/i18n-core** for full Chinese / English coverage. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Industry & template picker**: 6 industries (Doctor, Homeopathy, School, Hotel, Real Estate, Restaurant) and 6 templates with automatic industry sync
- **Color themes**: 5 presets plus a custom color picker; preview primary color, nav bar and config chips update together
- **Pages & features**: 6 pages and 7 features (WhatsApp Integration, Appointment Booking, Payment Gateway, Live Chat, Chatbot, SEO, AEO)
- **Live preview**: desktop and mobile (375×667 device frame) modes with localized hero copy and CTAs
- **Quote & timeline**: base price ₹15,000 (3 pages, 7 days) + ₹3,000 per extra page + feature surcharges; automatic Starter / Pro / Enterprise tier and four-phase timeline
- **Proposal & quote export**: builds a structured proposal from the current configuration with print/Save as PDF, clipboard copy, mailto draft, and a local "Start Project" status
- **Proposal & quote closure**: export a structured proposal with print/Save as PDF, clipboard copy, share link (`?c=`), mailto draft and local project-start state; multi-currency quote (INR/USD/EUR/CNY), 50% deposit, persisted configuration and one-click reset
- **Responsive & mobile**: sidebar turns into a drawer below 1024px (menu button, overlay, Escape), single-column layout below 1280px, no horizontal overflow from 320px to 1440px
- **Bilingual i18n**: Simplified Chinese by default, switchable to English, persisted to `localStorage`; 155 keys with strict zh/en parity
- **Modular architecture**: `App.tsx` keeps state orchestration and persistence (~390 lines), with 11 dashboard components plus `data/catalog.ts` and `lib/{pricing,proposal,preferences,assets}.ts`
- **Localized assets**: six hero images as local WebP (800×400) and self-hosted WOFF2 fonts; zero third-party runtime network requests
- **Brand consistency**: favicon, apple-touch-icon, Web App Manifest and in-app header all use `public/yyc3-icons`
- **Full production loop**: semantic PR titles + CODEOWNERS review → build → 55 unit tests (coverage ≥85/80/75/85) → Playwright E2E (10 specs on production build) → audit + CodeQL + Dependabot → GitHub Pages staging + Lighthouse assertions → tagged release with auto Release → 30-min uptime monitoring with issue alerts → tag/SHA whitelisted rollback
- **Quality gates**: TypeScript strict mode, Vitest 5 with coverage thresholds (55 tests), axe-core accessibility audit, DOM interaction tests, i18n/docs/headers/assets check scripts, GitHub Actions CI
- **Local-first**: no accounts, uploads, or tracking; all configuration and demo data stay in the browser

### Quick Start

Requires Node.js 22 and pnpm 10.27.0 (see `.mise.toml` and `packageManager`).

```bash
git clone git@github.com:YYC-Cube/YYC3-SaaS-Website-Builder-Dashboard.git
cd YYC3-SaaS-Website-Builder-Dashboard
pnpm install
pnpm run dev        # http://localhost:8443
```

Full verification suite:

```bash
pnpm run typecheck
pnpm run check:i18n
pnpm run check:docs
pnpm run check:headers
pnpm run check:assets
pnpm run test:coverage
pnpm run e2e
pnpm run build
```

### Architecture

The Chinese section above contains the full Mermaid architecture diagram, interaction sequence diagram, module responsibility table, project tree, brand icon matrix, i18n guide and badge rationale. Key modules:

| Module | Path | Responsibility |
| ---- | ---- | ---- |
| Entry | `index.html`, `src/main.tsx` | Page shell, brand icons, mount `I18nProvider` and `App` |
| Main UI | `src/app/App.tsx` | State orchestration and layout composition (~304 lines) |
| Dashboard views | `src/app/components/dashboard/` | 11 components: Header, Sidebar, PreviewToolbar, WebsitePreview, TimelinePanel, PricingPanel, StatsGrid, ConfigurationSummary, ProposalDialog and more |
| Catalog | `src/app/data/catalog.ts` | Domain option catalogs and localization key maps |
| i18n | `src/i18n/`, `src/app/context/I18nContext.tsx` | Engine singleton, 155-key locale tables, switching and persistence |
| Pricing | `src/app/lib/pricing.ts` | Pure functions for quotes, delivery days, tiers and timeline (unit tested) |
| Proposal | `src/app/lib/proposal.ts` | Pure functions for structured proposals, plain-text summaries and mailto links |
| Preferences & share | `src/app/lib/preferences.ts` | Defaults, validation, localStorage persistence and URL share encoding |
| UI kit | `src/app/components/ui/` | shadcn-style reusable primitives |
| Brand assets | `public/yyc3-icons/`, `public/manifest.webmanifest` | Cross-platform icons and PWA manifest |

### Internationalization

- Default locale `zh-CN`, supported locales `zh-CN` / `en`, fallback `en`
- Locale tables: `src/i18n/locales/zh-CN.ts` and `en-US.ts` (155 keys each, `{placeholder}` interpolation)
- `I18nProvider` exposes `useI18n()` → `{ locale, t, setLocale, isZh }`; preference stored in `localStorage['yyc3-dashboard:locale']` and synced to `<html lang>`
- `pnpm run check:i18n` enforces key parity, placeholder parity and source key references

### Documentation

| Document | Description |
| ---- | ---- |
| [docs/README.md](docs/README.md) | Project documentation index |
| [Architecture Navigation](docs/00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md) | Document tree, roles and maintenance rules |
| [Audit Summary Report](docs/00-YYC3-项目总览-目录索引/0002-YYC3-项目总览-全景审核总结报告.md) | Full audit, fixes, CI incident and verification results |
| [Improvement Suggestions](docs/00-YYC3-项目总览-目录索引/0003-YYC3-项目总览-改进建议文档.md) | Prioritized follow-up recommendations |
| [Benchmark, Production Loop & Roadmap](docs/00-YYC3-项目总览-目录索引/0004-YYC3-项目总览-行业对标与生产演进评估.md) | 2026 peer benchmark, community data, production loop and phased roadmap |
| [Production Loop Report](docs/00-YYC3-项目总览-目录索引/0005-YYC3-项目总览-生产闭环实施总结与评估报告.md) | End-to-end loop (commit→review→build→test→security→staging→release→monitor→rollback) implementation report |
| [Quick Start](docs/03-YYC3-项目开发-实施阶段/0301-YYC3-项目开发-快速开始.md) | Setup, run and verification |
| [Architecture](docs/03-YYC3-项目开发-实施阶段/0303-YYC3-项目开发-项目结构与架构说明.md) | Structure, data flow and pricing rules |
| [Testing](docs/04-YYC3-项目测试-审核阶段/0401-YYC3-项目测试-测试策略与质量门禁.md) | Test strategy and CI gates |
| [Deployment & CI](docs/05-YYC3-项目部署-文档闭环/0501-YYC3-项目部署-构建发布与CI运维.md) | Build, release and Dependabot fix |
| [Security & Compliance](docs/07-YYC3-项目合规-安全保障/0701-YYC3-项目合规-安全政策与合规清单.md) | Security design and compliance checklist |

### Contributing, Security & License

- See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before contributing
- Report vulnerabilities privately per [SECURITY.md](SECURITY.md)
- MIT licensed — see [LICENSE](LICENSE); third-party attributions in [ATTRIBUTIONS.md](ATTRIBUTIONS.md)

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
