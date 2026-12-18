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
- Only third-party network requests are public Unsplash hero images and Google Fonts stylesheets referenced in source / 仅有的第三方网络请求为源码引用的 Unsplash 公开图片与 Google Fonts 样式表
- No `dangerouslySetInnerHTML`; user-visible content is rendered as plain text / 不使用 `dangerouslySetInnerHTML`，界面内容均按纯文本渲染
- Locale preference is stored in `localStorage` only (`yyc3-dashboard:locale`), never transmitted / 语种偏好仅保存于 `localStorage`（`yyc3-dashboard:locale`），不对外传输
- Release builds run dependency and configuration checks through GitHub Actions CI / 发布构建通过 GitHub Actions CI 执行依赖与配置校验

## Scope / 范围

In scope: this repository's application code and build output. Out of scope: browser/OS platform bugs, third-party content, and social engineering. / 范围内：本仓库应用代码与构建产物；范围外：浏览器/OS 平台缺陷、第三方内容与社会工程。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来 · <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
