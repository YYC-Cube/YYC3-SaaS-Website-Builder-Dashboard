# YYC3-SaaS-Website-Builder-Dashboard

YYC³ SaaS Website Builder Dashboard — React 18 + Vite 6 + Tailwind CSS 4，运行于 Figma Make 的 SaaS 网站搭建工作台（社区版）。

## Development Server

A Vite development server runs on `$PORT` (default `8443`). Source changes are reflected through hot reload.

```bash
pnpm install
pnpm run dev
```

## Quality Gates

```bash
pnpm run typecheck
pnpm run check:i18n
pnpm run check:docs
pnpm run test
pnpm run build
```

## Key Files

- `src/main.tsx` — 浏览器入口，挂载 `I18nProvider`
- `src/app/App.tsx` — 主界面（配置、预览、时间线、报价）
- `src/app/lib/pricing.ts` — 报价与工期纯函数
- `src/i18n/` — `@yyc3/i18n-core` 引擎装配与中英词条（默认 `zh-CN`）
- `src/app/context/I18nContext.tsx` — 语种状态与切换
- `public/yyc3-icons/` — 全端品牌图标；`public/yyc3-family.png` — README 顶图
- `vite.figma.config.ts` — Figma Make 包装配置
- `.mise.toml` — 工具链版本（Node 22 / pnpm 10.27.0）
- `.github/workflows/ci.yml` — CI 质量门禁
- `.github/dependabot.yml` — 依赖更新（仅根 workspace）

## Project Guidelines

- 团队标规：[docs/YYC3-团队通用-标规文档/README.md](docs/YYC3-团队通用-标规文档/README.md)
- 文档导航：[docs/README.md](docs/README.md)
- 贡献指南：[CONTRIBUTING.md](CONTRIBUTING.md)

所有界面文案必须同时维护 `src/i18n/locales/zh-CN.ts` 与 `src/i18n/locales/en-US.ts`；品牌图标统一使用 `public/yyc3-icons`，不新增独立 logo 文件。
