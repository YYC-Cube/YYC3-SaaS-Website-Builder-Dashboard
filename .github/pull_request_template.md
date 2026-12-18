# PR 说明 / Pull Request Description

<!--
  请先阅读 CONTRIBUTING.md / Please read CONTRIBUTING.md first.
  合并前 CI 门禁必须全部通过 / All CI gates must pass before merge:
  typecheck · i18n · docs · headers · assets · coverage(≥85/80/75/85) · build · E2E · audit
-->

## 变更类型 / Change Type

<!-- 勾选一项 / Check one -->

- [ ] `feat` 新功能 / New feature
- [ ] `fix` 缺陷修复 / Bug fix
- [ ] `docs` 文档 / Documentation
- [ ] `ci` 流水线 / Pipeline
- [ ] `refactor` 重构（无行为变化）/ Refactor
- [ ] `test` 测试 / Tests
- [ ] `chore` 杂项 / Chore

## 变更说明 / What & Why

<!-- 做了什么、为什么做、影响面；关联 Issue 用 Fixes #N / What changed, why, and impact; link issues with Fixes #N -->

-

## 自查清单 / Checklist

- [ ] 界面文案已同步维护 `src/i18n/locales/zh-CN.ts` 与 `en-US.ts`（`pnpm run check:i18n` 通过）
- [ ] 新增源码/脚本/配置含 YYC³ 标头（`pnpm run check:headers` 通过）
- [ ] 涉及文档时 `pnpm run check:docs` 通过（front matter / 标尾 / 相对链接）
- [ ] 新增/变更图片字体为真实文件（`pnpm run check:assets` 通过，非 LFS 指针）
- [ ] 测试与覆盖率门禁通过（`pnpm run test:coverage`，语句/行 ≥85%、分支 ≥75%、函数 ≥80%）
- [ ] 品牌图标使用 `public/yyc3-icons`，未新增独立 logo 文件
- [ ] 未引入账号 / 上传 / 追踪等后端行为（保持本地优先）

## 验证证据 / Verification

<!-- 命令输出摘要、截图或测试结果 / Command output summary, screenshots, or test results -->

-
