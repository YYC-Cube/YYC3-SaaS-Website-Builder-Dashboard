#!/usr/bin/env node
/**
 * file: check-docs.mjs
 * description: 文档规范校验 — 校验项目文档元数据、标头标尾与相对链接有效性
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [script],[docs],[ci],[validation]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 按 YYC³《标头标尾》与《开发标准》校验项目文档 front matter、标尾与相对链接。
 *
 * details:
 * - 校验 docs/ 下项目自有文档（跳过团队通用标规与开发指南、历史验收模版目录）
 * - 必填字段、file 字段与磁盘文件名一致、title 与 H1 一致、日期格式、合法 YAML tags、category 枚举、标尾
 * - 校验仓库根 README / 社区文件与项目文档中的相对链接与图片路径真实存在
 * - 校验 README 顶图引用 public/yyc3-family.png 且未强加缩放宽度
 *
 * dependencies: node 内置模块 fs / path
 * exports: 无（命令行脚本）
 * notes: 链接校验会跳过 fenced code block 内示例文本。
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SKIP_DIRECTORIES = new Set([
  'node_modules',
  '.git',
  'dist',
  '.figma',
]);

const REQUIRED_FIELDS = [
  'file',
  'title',
  'description',
  'author',
  'version',
  'created',
  'updated',
  'status',
  'tags',
  'category',
  'language',
  'audience',
  'complexity',
];

const CATEGORY_ENUM = new Set([
  'general',
  'technical',
  'api',
  'project',
  'design',
  'guide',
  'policy',
]);

const errors = [];
let checkedDocs = 0;
let checkedLinks = 0;

/** 递归收集 docs 目录下需要纳入规范校验的 Markdown 文档。 */
function collectProjectDocs(directory, accumulator = []) {
  for (const entry of readdirSync(directory)) {
    if (SKIP_DIRECTORIES.has(entry)) continue;
    const full = path.join(directory, entry);
    if (statSync(full).isDirectory()) {
      collectProjectDocs(full, accumulator);
    } else if (entry.endsWith('.md')) {
      accumulator.push(full);
    }
  }
  return accumulator;
}

/** 解析简单 YAML front matter 为键值映射。 */
function parseFrontMatter(text) {
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return null;
  const block = text.slice(4, end);
  const fields = {};
  for (const line of block.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const separator = trimmed.indexOf(':');
    if (separator === -1) continue;
    fields[trimmed.slice(0, separator).trim()] = trimmed.slice(separator + 1).trim();
  }
  return fields;
}

const docs = collectProjectDocs(path.join(ROOT, 'docs'));

for (const file of docs) {
  checkedDocs += 1;
  const relative = path.relative(ROOT, file);
  const text = readFileSync(file, 'utf8');
  const fields = parseFrontMatter(text);

  if (!fields) {
    errors.push(`${relative}: 缺少 YAML front matter`);
    continue;
  }

  for (const field of REQUIRED_FIELDS) {
    if (!fields[field]) errors.push(`${relative}: 缺少必填字段 ${field}`);
  }

  if (fields.file && fields.file !== path.basename(file)) {
    errors.push(`${relative}: file 字段 "${fields.file}" 与磁盘文件名不一致`);
  }

  const h1 = text.match(/^# (.+)$/m);
  if (!h1) {
    errors.push(`${relative}: 缺少 H1 标题`);
  } else if (fields.title && fields.title !== h1[1].trim()) {
    errors.push(`${relative}: title 字段与 H1 不一致`);
  }

  for (const dateField of ['created', 'updated']) {
    if (fields[dateField] && !/^\d{4}-\d{2}-\d{2}$/.test(fields[dateField])) {
      errors.push(`${relative}: ${dateField} 日期格式应为 YYYY-MM-DD`);
    }
  }

  if (fields.tags && !/^\[[^[\]]+(, [^[\]]+)+\]$/.test(fields.tags)) {
    errors.push(`${relative}: tags 必须为合法 YAML 序列，如 [a, b, c]`);
  }

  if (fields.category && !CATEGORY_ENUM.has(fields.category)) {
    errors.push(`${relative}: category "${fields.category}" 不在标规枚举内`);
  }

  if (!text.includes('Words Initiate Quadrants, Language Serves as Core for Future')) {
    errors.push(`${relative}: 缺少标准品牌标语`);
  }

  // 统计页脚时忽略 fenced code block 与行内代码中的示例片段
  const contentWithoutCode = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '');
  const footerCount = (contentWithoutCode.match(/<p align="center">/g) || []).length;
  if (footerCount !== 1) {
    errors.push(`${relative}: 标准页脚应出现 1 次，实际 ${footerCount} 次`);
  }
}

/** 按 GitHub slug 规则生成标题锚点。 */
function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{Letter}\p{Number}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

/** 提取 Markdown 内容中所有标题锚点（忽略 fenced code block）。 */
function collectAnchors(content) {
  const anchors = new Set();
  let inFence = false;
  for (const line of content.split('\n')) {
    if (line.trim().startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^#{1,6}\s+(.+)$/);
    if (match) anchors.add(slugify(match[1]));
  }
  return anchors;
}

/** 收集需要做相对链接校验的 Markdown 文案（README、社区文件与项目文档）。 */
const linkTargets = new Set(docs);
for (const name of ['README.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'SECURITY.md', 'CODE_OF_CONDUCT.md']) {
  const full = path.join(ROOT, name);
  if (existsSync(full)) linkTargets.add(full);
}

const anchorCache = new Map();

for (const file of linkTargets) {
  const relative = path.relative(ROOT, file);
  const content = readFileSync(file, 'utf8');
  const lines = content.split('\n');
  let inFence = false;

  lines.forEach((line, index) => {
    if (line.trim().startsWith('```')) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;

    // 跳过行内代码片段，避免把文档中的示例 Markdown 语法误判为真实链接
    const scanLine = line.replace(/`[^`]*`/g, '');

    const linkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    for (const match of scanLine.matchAll(linkPattern)) {
      const target = match[1];
      if (/^(https?:|mailto:|data:|#)/i.test(target)) continue;

      checkedLinks += 1;
      const [pathPart, rawAnchor] = target.split('#');
      const decodedPath = decodeURIComponent(pathPart || '');
      const resolved = pathPart
        ? path.resolve(path.dirname(file), decodedPath)
        : file;

      if (pathPart && !existsSync(resolved)) {
        errors.push(`${relative}:${index + 1}: 链接/图片目标不存在 -> ${target}`);
        continue;
      }

      if (rawAnchor && existsSync(resolved) && resolved.endsWith('.md')) {
        if (!anchorCache.has(resolved)) {
          anchorCache.set(resolved, collectAnchors(readFileSync(resolved, 'utf8')));
        }
        const anchor = decodeURIComponent(rawAnchor).toLowerCase();
        if (!anchorCache.get(resolved).has(anchor)) {
          errors.push(`${relative}:${index + 1}: 锚点不存在 -> ${target}`);
        }
      }
    }
  });
}

// README 顶图规范：引用 public/yyc3-family.png 且保持原尺寸（不写 width/height 属性）
const readmePath = path.join(ROOT, 'README.md');
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, 'utf8');
  if (!/!\[[^\]]*\]\((?:\.\/)?public\/yyc3-family\.png\)/.test(readme)) {
    errors.push('README.md: 顶图必须引用 public/yyc3-family.png 且保持原尺寸');
  }
  if (!existsSync(path.join(ROOT, 'public/yyc3-family.png'))) {
    errors.push('public/yyc3-family.png: 文件不存在');
  }
  if (/<img[^>]+yyc3-family\.png[^>]+width=/.test(readme)) {
    errors.push('README.md: 顶图不得强制指定 width，需保持原尺寸展示');
  }
}

console.log('=== 文档规范校验 ===');
console.log(`已校验项目文档：${checkedDocs} 篇`);
console.log(`已校验相对链接/图片：${checkedLinks} 处`);

if (errors.length > 0) {
  console.error(`\n[FAIL] 发现 ${errors.length} 个问题：`);
  errors.forEach((error) => console.error(`  - ${error}`));
  console.log('\n=== 校验结果：FAIL ===');
  process.exit(1);
}

console.log('元数据、标头标尾与相对链接校验全部通过');
console.log('\n=== 校验结果：PASS ===');
