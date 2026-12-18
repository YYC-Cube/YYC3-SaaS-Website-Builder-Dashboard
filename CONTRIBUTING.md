# Contributing to YYC3-SaaS-Website-Builder-Dashboard / 贡献指南

Thank you for your interest in contributing to YYC3-SaaS-Website-Builder-Dashboard! / 感谢你对 YYC3-SaaS-Website-Builder-Dashboard 的贡献兴趣！

## Code of Conduct / 行为准则

By participating, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). / 参与即表示你同意遵守我们的[行为准则](CODE_OF_CONDUCT.md)。

## Getting Started / 快速开始

```bash
git clone git@github.com:YYC-Cube/YYC3-SaaS-Website-Builder-Dashboard.git
cd YYC3-SaaS-Website-Builder-Dashboard
pnpm install
pnpm run dev
```

The development server runs on `http://localhost:8443` by default (override with `PORT`). / 开发服务器默认运行在 `http://localhost:8443`，可通过 `PORT` 环境变量覆盖。

## How to Contribute / 如何贡献

1. Fork the repository and create a branch from `main` / 从 `main` 创建功能分支
   - `feat/<topic>` for features / 功能分支
   - `fix/<topic>` for bug fixes / 修复分支
   - `docs/<topic>` for documentation / 文档分支
2. Keep changes minimal and focused; do not refactor unrelated code / 保持变更最小且聚焦，不重构无关代码
3. Write clear commit messages / 编写清晰的提交信息

## Development Workflow / 开发流程

Before opening a pull request, run the full verification suite / 提交 PR 前请运行完整验证套件：

```bash
pnpm exec tsc --noEmit
pnpm run check:i18n
pnpm run check:docs
pnpm run test
pnpm run build
```

All checks must pass. / 所有检查必须通过。

## Code Guidelines / 编码规范

- Follow the existing patterns: React function components, TypeScript strict mode, Tailwind CSS 4, lucide-react icons / 遵循现有模式：React 函数组件、TypeScript 严格模式、Tailwind CSS 4、lucide-react 图标
- UI copy must be added to both `src/i18n/locales/zh-CN.ts` and `src/i18n/locales/en-US.ts`; default locale is `zh-CN` / 界面文案必须同时补充中英文词条，默认语种为 `zh-CN`
- Use brand icons from `public/yyc3-icons`; do not introduce new logo files / 品牌图标统一使用 `public/yyc3-icons`，不新增独立 logo 文件
- Follow team standards in `docs/YYC3-团队通用-标规文档` / 遵循团队标规文档
- Keep the app local-first: no accounts, uploads, or tracking / 保持本地优先：不引入账号、上传或追踪

## Reporting Bugs / 报告缺陷

Open an issue with: expected behavior, actual behavior, reproduction steps, browser/OS versions. For security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a public issue. / 提交缺陷请包含预期行为、实际行为、复现步骤与浏览器/OS 版本。安全漏洞请遵循 [SECURITY.md](SECURITY.md) 私下报告。

## License / 许可证

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE). / 贡献即同意你的贡献以 [MIT 许可证](LICENSE) 发布。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来 · <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
