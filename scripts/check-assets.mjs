#!/usr/bin/env node
/**
 * file: check-assets.mjs
 * description: 静态资源完整性校验 — 确认图片与字体为真实二进制而非 Git LFS 指针
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [script],[assets],[lfs],[ci]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 校验 README 顶图、Web 图标、本地化行业主图与字体存在且为真实文件（非 LFS 指针）。
 *
 * details:
 * - 检查文件魔数：PNG（\x89PNG）、WebP（RIFF....WEBP）、WOFF2（wOF2）
 * - 识别并拒绝 Git LFS pointer（"version https://git-lfs.github.com/spec/v1"）
 * - 在启用 actions/checkout lfs:true 的 CI 中执行，防止产物缺失资源
 *
 * dependencies: node 内置模块 fs / path
 * exports: 无（命令行脚本）
 * notes: 作为 CI 门禁 pnpm run check:assets 执行。
 */

import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LFS_PREFIX = 'version https://git-lfs.github.com/spec/v1';

const checks = [
  { file: 'public/yyc3-family.png', magic: 'png' },
  ...['16', '32', '48', '64', '180', '192', '512'].map((size) => ({
    file: `public/yyc3-icons/web/favicon-${size}.png`,
    magic: 'png',
  })),
  ...['doctor', 'homeopathy', 'school', 'hotel', 'realestate', 'restaurant'].map((slug) => ({
    file: `public/yyc3-assets/hero-${slug}.webp`,
    magic: 'webp',
  })),
  ...['plus-jakarta-sans-latin', 'dm-mono-400', 'dm-mono-500'].map((name) => ({
    file: `public/fonts/${name}.woff2`,
    magic: 'woff2',
  })),
];

function hasMagic(buffer, magic) {
  if (magic === 'png') return buffer.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  if (magic === 'webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (magic === 'woff2') return buffer.subarray(0, 4).toString('ascii') === 'wOF2';
  return false;
}

const errors = [];
for (const { file, magic } of checks) {
  let buffer;
  try {
    buffer = readFileSync(path.join(ROOT, file));
  } catch {
    errors.push(`${file}: 文件不存在或无法读取`);
    continue;
  }
  if (buffer.subarray(0, LFS_PREFIX.length).toString('utf8') === LFS_PREFIX) {
    errors.push(`${file}: 是 Git LFS 指针而非真实资源（请启用 actions/checkout lfs:true 或 git lfs pull）`);
    continue;
  }
  if (!hasMagic(buffer, magic)) {
    errors.push(`${file}: 文件魔数不符合 ${magic} 格式（大小 ${buffer.length} 字节）`);
  }
}

console.log('=== 静态资源完整性校验 ===');
console.log(`已校验资源：${checks.length} 个`);

if (errors.length > 0) {
  console.error(`\n[FAIL] 发现 ${errors.length} 个问题：`);
  errors.forEach((error) => console.error(`  - ${error}`));
  console.log('\n=== 校验结果：FAIL ===');
  process.exit(1);
}

console.log('全部图片与字体为真实资源文件（非 LFS 指针）');
console.log('\n=== 校验结果：PASS ===');
