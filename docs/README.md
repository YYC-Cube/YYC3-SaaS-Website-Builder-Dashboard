---
file: README.md
title: YYC³ SaaS Website Builder Dashboard — 文档总索引
description: 项目文档导航 — 总览、开发、测试、部署、合规文档与团队标规入口
author: YYC³ Team <admin@0379.email>
version: v1.0.0
created: 2026-12-18
updated: 2026-12-18
status: stable
tags: [index, documentation, navigation]
category: general
language: zh-CN
audience: developers,managers,stakeholders
complexity: basic
project: yyc3-saas-website-builder-dashboard
phase: development
---

# YYC³ SaaS Website Builder Dashboard — 文档总索引

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

---

## 核心理念

**五高架构**：高可用 | 高性能 | 高安全 | 高扩展 | 高智能
**五标体系**：标准化 | 规范化 | 自动化 | 可视化 | 智能化
**五化转型**：流程化 | 数字化 | 生态化 | 工具化 | 服务化
**五维评估**：时间维 | 空间维 | 属性维 | 事件维 | 关联维

---

## 一、目录职责

`docs/` 目录包含三类内容：

1. **项目自有文档**：编号目录 `00-` / `03-` / `04-` / `05-` / `07-` 与 `logs/`，面向本仓库的开发者、维护者与验收者，遵循《YYC³ 团队通用-标头标尾》与《YYC³ 团队通用-开发标准》。
2. **团队标规文档**：`YYC3-团队通用-标规文档/`（团队级强制规范，随团队标准仓库同步维护）。
3. **团队开发指南**：`YYC3-团队通用-开发指南/`（面向开发者的落地指南）。
4. **闭环验收系统**：`YYC3-项目闭环-验收系统/`（团队级验收方法论文档；其中 `reports/` 用于归档项目级报告）。

## 二、项目文档清单

| 编号 | 文档 | 说明 |
| ---- | ---- | ---- |
| 00-0001 | [YYC³ 项目总览-文档架构导航](./00-YYC3-项目总览-目录索引/0001-YYC3-项目总览-文档架构导航.md) | 文档架构树、角色阅读路径与维护规则 |
| 00-0002 | [YYC³ 项目总览-全景审核总结报告](./00-YYC3-项目总览-目录索引/0002-YYC3-项目总览-全景审核总结报告.md) | 全局扫描、问题修复、CI 衔接、测试与文档成果总结 |
| 00-0003 | [YYC³ 项目总览-改进建议文档](./00-YYC3-项目总览-目录索引/0003-YYC3-项目总览-改进建议文档.md) | 按优先级排列的可落地改进建议 |
| 00-0004 | [YYC³ 项目总览-行业对标与生产演进评估](./00-YYC3-项目总览-目录索引/0004-YYC3-项目总览-行业对标与生产演进评估.md) | 同类型产品对标、社区数据、生产闭环与分阶段演进路线 |
| 00-0005 | [YYC³ 项目总览-生产闭环实施总结与评估报告](./00-YYC3-项目总览-目录索引/0005-YYC3-项目总览-生产闭环实施总结与评估报告.md) | 全链路生产闭环（提交→评审→构建→测试→安全→预发→发布→监控→回滚）实施总结 |
| 03-0301 | [YYC³ 项目开发-快速开始](./03-YYC3-项目开发-实施阶段/0301-YYC3-项目开发-快速开始.md) | 环境要求、安装、启动与首轮验证 |
| 03-0302 | [YYC³ 项目开发-环境配置](./03-YYC3-项目开发-实施阶段/0302-YYC3-项目开发-环境配置.md) | 工具链、npm 源、环境变量与构建配置 |
| 03-0303 | [YYC³ 项目开发-项目结构与架构说明](./03-YYC3-项目开发-实施阶段/0303-YYC3-项目开发-项目结构与架构说明.md) | 目录结构、分层架构与数据流 |
| 03-0304 | [YYC³ 项目开发-开发规范](./03-YYC3-项目开发-实施阶段/0304-YYC3-项目开发-开发规范.md) | 代码、i18n、图标、文档与提交规范 |
| 03-0305 | [YYC³ 项目开发-调试与常见问题](./03-YYC3-项目开发-实施阶段/0305-YYC3-项目开发-调试与常见问题.md) | 本地调试、构建排障与 FAQ |
| 03-0306 | [YYC³ 项目开发-组件与接口说明](./03-YYC3-项目开发-实施阶段/0306-YYC3-项目开发-组件与接口说明.md) | 组件、类型、i18n 与报价接口契约 |
| 04-0401 | [YYC³ 项目测试-测试策略与质量门禁](./04-YYC3-项目测试-审核阶段/0401-YYC3-项目测试-测试策略与质量门禁.md) | Vitest 单测、静态检查与 CI 门禁 |
| 05-0501 | [YYC³ 项目部署-构建发布与 CI 运维](./05-YYC3-项目部署-文档闭环/0501-YYC3-项目部署-构建发布与CI运维.md) | 构建产物、发布流程、CI 与 Dependabot 修复 |
| 07-0701 | [YYC³ 项目合规-安全政策与合规清单](./07-YYC3-项目合规-安全保障/0701-YYC3-项目合规-安全政策与合规清单.md) | 安全设计、隐私边界与开源合规核查 |
| 日志 1 | [2026-12-18 全局审核与 CI 修复-会话日志](./logs/2026-12-18-全局审核与CI修复-会话日志.md) | 首次全局审核与 CI 修复留痕 |
| 日志 2 | [2026-12-18 遗留闭环与行业对标-会话日志](./logs/2026-12-18-遗留闭环与行业对标-会话日志.md) | 依赖治理、方案导出、标规统一与行业对标留痕 |
| 日志 3 | [2026-12-18 全局收尾闭环-会话日志](./logs/2026-12-18-全局收尾闭环-会话日志.md) | 响应式、资源本地化、无障碍、交互测试与 Phase 1 收尾留痕 |
| 日志 4 | [2026-12-18 生产闭环实施-会话日志](./logs/2026-12-18-生产闭环实施-会话日志.md) | 全链路生产闭环（评审/集成/安全/部署/监控/回滚）实施与远程验证留痕 |

## 三、根目录与社区文档

| 文档 | 说明 |
| ---- | ---- |
| [README.md](../README.md) | 双语项目说明、徽章体系、架构可视化与快速开始 |
| [CHANGELOG.md](../CHANGELOG.md) | 版本变更记录（Keep a Changelog） |
| [CONTRIBUTING.md](../CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md) | 贡献者行为准则（Contributor Covenant 2.1） |
| [SECURITY.md](../SECURITY.md) | 安全政策与漏洞报告流程 |
| [LICENSE](../LICENSE) | MIT 许可证 |
| [ATTRIBUTIONS.md](../ATTRIBUTIONS.md) | 第三方素材与组件署名 |

## 四、团队标规与开发指南

- [YYC³ 团队通用标规文档 — 目录索引](./YYC3-团队通用-标规文档/README.md)
- [YYC³ 团队通用开发指南 — 目录索引](./YYC3-团队通用-开发指南/README.md)
- [YYC³ 项目闭环验收系统 — 目录索引](./YYC3-项目闭环-验收系统/README.md)

## 五、阅读路径

| 角色 / 场景 | 建议顺序 |
| ---- | ---- |
| 首次接触项目 | 本页 → 00-0001 → 03-0301 → 03-0303 → README |
| 日常开发 | 03-0304 → 03-0306 → 03-0305 |
| 测试与发版 | 04-0401 → 05-0501 → 00-0002 |
| 安全与合规 | 07-0701 → SECURITY → CODE_OF_CONDUCT → CONTRIBUTING |
| 技术负责人审核 | 00-0002 → 00-0003 → CI 运行记录 |

## 六、文档不变量

1. 项目自有文档文件名使用 `{4位序号}-YYC3-{功能}-{描述}.md` 或 `YYYY-MM-DD-{任务名}-会话日志.md`
2. 全部项目文档使用《YYC³ 团队通用-标头标尾》§二 标头与 §4.3 标尾
3. `file` 字段与磁盘文件名一致，`title` 字段与正文 H1 一致
4. `tags` 必须为合法 YAML 序列 `[a, b, c]`，数量 2–4 个
5. `category` 取枚举值：`general` / `technical` / `api` / `project` / `design` / `guide` / `policy`
6. 正文品牌统一写作 `YYC³`；路径与包名使用 ASCII `yyc3-*`
7. 文档元数据与相对链接由 `pnpm run check:docs` 自动校验，CI 强制执行

## 七、质量门禁

```bash
pnpm run typecheck     # TypeScript 严格模式类型检查
pnpm run check:i18n    # 中英词条键、占位符与源码引用一致性
pnpm run check:docs    # 文档元数据、标头标尾与相对链接有效性
pnpm run test          # Vitest 单元测试
pnpm run build         # 生产构建（vite.figma.config.ts）
```

---

## 变更历史

| 版本 | 日期 | 变更内容 | 作者 |
| ---- | ---- | -------- | ---- |
| v1.3.0 | 2026-12-18 | 补录生产闭环评估报告（0005）、第四轮会话日志与全链路工作流 | YYC³ Team |
| v1.2.0 | 2026-12-18 | 补录全局收尾闭环会话日志，更新 Phase 0/1 落地状态与覆盖率门禁说明 | YYC³ Team |
| v1.1.0 | 2026-12-18 | 补录行业对标与生产演进评估（0004）、第二轮会话日志，更新质量门禁为 check:headers + test:coverage | YYC³ Team |
| v1.0.0 | 2026-12-18 | 建立项目文档总索引、编号目录与质量门禁说明 | YYC³ Team |


<!-- yyc3:dev-docs-index -->
## 开发者文档（统一入口）

- [开发者文档目录索引](./yyc3-saas-website-builder-dashboard/README.md)
- [架构说明](./yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-架构说明.md)
- [快速开始与构建测试](./yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-快速开始-构建测试.md)
- [发布运维与 FAQ](./yyc3-saas-website-builder-dashboard/yyc3-saas-website-builder-dashboard-发布运维-FAQ.md)

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
