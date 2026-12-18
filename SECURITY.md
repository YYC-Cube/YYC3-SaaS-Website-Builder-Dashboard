# Security Policy / 安全政策

## Supported Versions / 支持版本

| Version | Supported / 是否支持 |
| --- | --- |
| 1.0.x | ✅ |

## Reporting a Vulnerability / 报告漏洞

**Do not open a public GitHub issue for security vulnerabilities.** / **请勿针对安全漏洞公开提交 GitHub issue。**

Instead, report privately: / 请私下报告：

- Email: [admin@0379.email](mailto:admin@0379.email)
- Subject prefix: `[SECURITY] YYC3-SaaS-Website-Builder-Dashboard`
- 请在邮件主题中包含 `[SECURITY] YYC3-SaaS-Website-Builder-Dashboard` 前缀。

Please include / 请包含：

1. A description of the vulnerability and its impact / 漏洞描述与影响
2. Reproduction steps or a proof of concept / 复现步骤或概念验证
3. Affected version(s) and environment(s) / 受影响版本与环境
4. Suggested fix, if any / 建议修复方案（如有）

## Response Timeline / 响应时限

- Acknowledgement within 3 business days / 3 个工作日内确认收到
- Initial assessment within 7 days / 7 天内给出初步评估
- Fix and coordinated disclosure as soon as reasonably possible / 尽快修复并协调披露

## Security Design of This Project / 本项目的安全设计

YYC3-SaaS-Website-Builder-Dashboard is a client-side demo dashboard with no backend, accounts, payments, or uploads; these invariants should be preserved in every change / YYC3-SaaS-Website-Builder-Dashboard 是纯前端演示工作台，无后端、账号、支付或上传，任何变更都必须保持以下不变量：

- No accounts, payments, tracking, or network uploads — all configuration and pricing data stay in the browser / 无账号、付费、追踪或上传，全部配置与报价数据留在浏览器内
- Demo/mock data only: quote calculation and project stats are deterministic front-end logic / 仅使用演示/模拟数据，报价与项目统计均为确定性的前端逻辑
- No third-party runtime network requests: hero images are bundled WebP files under `public/yyc3-assets/` and fonts are self-hosted WOFF2 under `public/fonts/` (SIL OFL 1.1) / 运行时无第三方网络请求：行业主图已本地化为 `public/yyc3-assets/` 下的 WebP，字体已自托管为 `public/fonts/` 下的 WOFF2（SIL OFL 1.1）
- No `dangerouslySetInnerHTML`; user-visible content is rendered as plain text / 不使用 `dangerouslySetInnerHTML`，界面内容均按纯文本渲染
- Locale preference and dashboard configuration are stored in `localStorage` only (`yyc3-dashboard:locale`, `yyc3-dashboard:config`), never transmitted / 语种偏好与工作台配置仅保存于 `localStorage`（`yyc3-dashboard:locale`、`yyc3-dashboard:config`），不对外传输
- Share links encode only non-sensitive configuration (industry, template, colors, pages, features, currency) into the URL `?c=` parameter; no server upload or tracking / 分享链接仅将非敏感配置（行业、模板、颜色、页面、功能、币种）编码到 URL `?c=` 参数，不上传服务器、不做追踪
- Proposal export uses local browser APIs only (print dialog, clipboard, `mailto:`); no proposal content leaves the device unless the user chooses to print or email it / 方案导出仅使用浏览器本地能力（打印、剪贴板、`mailto:`），除非用户主动打印或发送邮件，方案内容不会离开设备
- Release builds run dependency and configuration checks through GitHub Actions CI / 发布构建通过 GitHub Actions CI 执行依赖与配置校验

## Scope / 范围

In scope: this repository's application code and build output. Out of scope: browser/OS platform bugs, third-party content, and social engineering. / 范围内：本仓库应用代码与构建产物；范围外：浏览器/OS 平台缺陷、第三方内容与社会工程。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来 · <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
