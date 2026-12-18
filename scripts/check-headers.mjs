#!/usr/bin/env node
/**
 * file: check-headers.mjs
 * description: 代码与配置文件 YYC³ 标头校验 — 确保核心源码、脚本与配置含品牌标头
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [script],[header],[ci],[validation]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 扫描 src、scripts、根配置与 index.html，校验每个文件包含 YYC³ 品牌标头。
 *
 * details:
 * - 覆盖 src 下全部 ts/tsx/css、scripts 下 mjs、vite/vitest/postcss 配置、index.html、
 *   .gitignore 外的 YAML/TOML 配置与 GitHub 工作流
 * - 按《标头标尾》§3.5，严格 JSON 文件不强制注释标头（package.json、tsconfig.json 等跳过）
 * - 退出码非 0 表示存在缺失标头的文件
 *
 * dependencies: node 内置模块 fs / path
 * exports: 无（命令行脚本）
 * notes: 作为 CI 门禁 pnpm run check:headers 执行。
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const collectFiles = (dir, extensions, accumulator = []) => {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === '.git' || entry === 'dist' || entry === 'coverage') continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      collectFiles(full, extensions, accumulator);
    } else if (extensions.some((ext) => entry.endsWith(ext))) {
      accumulator.push(full);
    }
  }
  return accumulator;
};

const targets = new Set();

for (const file of collectFiles(path.join(ROOT, 'src'), ['.ts', '.tsx', '.css'])) {
  targets.add(file);
}
for (const file of collectFiles(path.join(ROOT, 'e2e'), ['.ts', '.tsx'])) {
  targets.add(file);
}
for (const file of collectFiles(path.join(ROOT, 'scripts'), ['.mjs', '.js'])) {
  targets.add(file);
}
for (const file of collectFiles(path.join(ROOT, '.github', 'workflows'), ['.yml'])) {
  targets.add(file);
}
for (const relative of [
  'vite.config.ts',
  'vitest.config.ts',
  'playwright.config.ts',
  'postcss.config.mjs',
  'index.html',
  '.github/dependabot.yml',
  '.mise.toml',
  'pnpm-workspace.yaml',
]) {
  targets.add(path.join(ROOT, relative));
}

const errors = [];
let checked = 0;

for (const file of [...targets].sort()) {
  const relative = path.relative(ROOT, file);
  let content;
  try {
    content = readFileSync(file, 'utf8');
  } catch {
    errors.push(`${relative}: 文件不存在或无法读取`);
    continue;
  }
  checked += 1;
  if (!content.includes('YYC³') && !content.includes('YanYuCloudCube')) {
    errors.push(`${relative}: 缺少 YYC³ 品牌标头（参考《YYC³ 团队通用-标头标尾》§三）`);
  }
}

console.log('=== 代码与配置文件标头校验 ===');
console.log(`已校验文件：${checked} 个`);

if (errors.length > 0) {
  console.error(`\n[FAIL] 发现 ${errors.length} 个文件缺少标头：`);
  errors.forEach((error) => console.error(`  - ${error}`));
  console.log('\n=== 校验结果：FAIL ===');
  process.exit(1);
}

console.log('所有源码、脚本与配置文件均包含 YYC³ 品牌标头');
console.log('\n=== 校验结果：PASS ===');
