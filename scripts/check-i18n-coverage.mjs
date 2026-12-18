#!/usr/bin/env node
/**
 * file: check-i18n-coverage.mjs
 * description: i18n 词条覆盖率校验 — 校验中英词条键一致、占位符一致与源码引用完整性
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [script],[i18n],[ci],[validation]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 校验 zh-CN 与 en 词条键完全一致、占位符一致，并反向校验源码引用的词条键。
 *
 * details:
 * - 逐一比较两个 locale 文件的扁平化键集合与 {placeholder} 集合
 * - 扫描 src/ 下的 tsx/ts 文件，校验静态引用的命名空间键均存在
 * - 扫描 JSX 文本节点中的中文字面量作为硬编码提示（不阻断）
 * - 退出码非 0 表示校验失败，可作为 CI 质量门禁
 *
 * dependencies: node 内置模块 fs / path
 * exports: 无（命令行脚本）
 * notes: 词条键通过文本解析提取，不使用 eval，不引入运行时依赖。
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const LOCALES_DIR = join(ROOT, 'src/i18n/locales');
const SRC_DIR = join(ROOT, 'src');

/** 词条命名空间白名单（与 locale 文件顶层键保持一致） */
const NAMESPACES = new Set([
  'common',
  'header',
  'sidebar',
  'industries',
  'colorThemes',
  'pages',
  'features',
  'preview',
  'industryContent',
  'configuration',
  'proposal',
  'timeline',
  'pricing',
  'stats',
  'currency',
  'a11y',
]);

/**
 * 解析 locale 源文件中的键路径与字符串值。
 * 通过行级文本匹配提取「键: '值'」形式的条目，避免执行任意代码。
 * @param {string} filePath locale 文件路径
 * @returns {Map<string, string>} 扁平化后的键与值
 */
function extractEntries(filePath) {
  const source = readFileSync(filePath, 'utf8');
  const entries = new Map();
  const stack = [];

  for (const rawLine of source.split('\n')) {
    const line = rawLine.trim();

    // 命名空间键：形如 "  common: {"
    const namespace = line.match(/^([A-Za-z_$][\w$]*)\s*:\s*\{\s*$/);
    if (namespace) {
      stack.push(namespace[1]);
      continue;
    }

    // 叶子键：形如 "    brand: 'YYC³',"
    const leaf = line.match(
      /^([A-Za-z_$][\w$]*)\s*:\s*(?:'([^']*)'|"([^"]*)"|`([^`]*)`)\s*,?\s*$/,
    );
    if (leaf && stack.length > 0) {
      const value = leaf[2] ?? leaf[3] ?? leaf[4] ?? '';
      entries.set(`${stack.join('.')}.${leaf[1]}`, value);
      continue;
    }

    // 关闭对象：形如 "  },"
    if (line === '},' || line === '}') {
      stack.pop();
    }
  }

  return entries;
}

/** 提取字符串中的 {placeholder} 集合（排序后用于比较） */
function placeholders(value) {
  return [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
}

/**
 * 递归收集源码目录下的 ts/tsx 文件。
 * @param {string} dir 目录
 * @returns {string[]} 文件路径数组
 */
function collectSourceFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...collectSourceFiles(full));
    } else if (full.endsWith('.tsx') || full.endsWith('.ts')) {
      if (!full.includes(`${join('src', 'i18n', 'locales')}`)) files.push(full);
    }
  }
  return files;
}

const zh = extractEntries(join(LOCALES_DIR, 'zh-CN.ts'));
const en = extractEntries(join(LOCALES_DIR, 'en-US.ts'));

const zhKeys = [...zh.keys()].sort();
const enKeys = [...en.keys()].sort();
const zhSet = new Set(zhKeys);
const enSet = new Set(enKeys);

const missingInEn = zhKeys.filter((k) => !enSet.has(k));
const missingInZh = enKeys.filter((k) => !zhSet.has(k));
const placeholderMismatch = zhKeys.filter(
  (k) => enSet.has(k) && placeholders(zh.get(k)) !== placeholders(en.get(k)),
);

console.log('=== i18n 词条覆盖率 ===');
console.log(`中文词条键：${zhKeys.length}`);
console.log(`英文词条键：${enKeys.length}`);

if (missingInEn.length > 0) {
  console.error(`\n[FAIL] 英文缺失 ${missingInEn.length} 个键：`);
  missingInEn.forEach((k) => console.error(`  - ${k}`));
}
if (missingInZh.length > 0) {
  console.error(`\n[FAIL] 中文缺失 ${missingInZh.length} 个键：`);
  missingInZh.forEach((k) => console.error(`  - ${k}`));
}
if (placeholderMismatch.length > 0) {
  console.error(`\n[FAIL] ${placeholderMismatch.length} 个键的占位符不一致：`);
  placeholderMismatch.forEach((k) =>
    console.error(`  - ${k}: zh={${placeholders(zh.get(k))}} en={${placeholders(en.get(k))}}`),
  );
}
if (missingInEn.length === 0 && missingInZh.length === 0 && placeholderMismatch.length === 0) {
  console.log('词条键与占位符一致：OK');
}

// 反向校验：源码中静态引用的词条键必须在词条表中存在
const STRING_PATTERN = /'([a-z][a-zA-Z0-9]*(?:\.[a-zA-Z0-9]+)+)'/g;
const usedKeys = new Map();

for (const file of collectSourceFiles(SRC_DIR)) {
  const source = readFileSync(file, 'utf8');
  const lines = source.split('\n');
  lines.forEach((line, index) => {
    if (line.trim().startsWith('*') || line.trim().startsWith('//')) return;
    for (const match of line.matchAll(STRING_PATTERN)) {
      const key = match[1];
      const namespace = key.split('.')[0];
      if (!NAMESPACES.has(namespace)) continue;
      if (!usedKeys.has(key)) {
        usedKeys.set(key, `${relative(ROOT, file)}:${index + 1}`);
      }
    }
  });
}

const danglingKeys = [...usedKeys.entries()].filter(([key]) => !zhSet.has(key));
if (danglingKeys.length > 0) {
  console.error(`\n[FAIL] 源码引用了 ${danglingKeys.length} 个不存在的词条键：`);
  danglingKeys.forEach(([key, location]) => console.error(`  - ${key} (${location})`));
} else {
  console.log(`源码引用键校验：OK（${usedKeys.size} 个引用键全部存在）`);
}

// 未被任何源码引用的词条（提示信息，不影响退出码）
const unusedKeys = zhKeys.filter((key) => !usedKeys.has(key));

// 硬编码文案粗检：JSX 文本节点中直接出现的中文
const HARDCODED_PATTERN = />([\u4e00-\u9fa5][^<>{}]{1,40})</g;
const findings = [];

for (const file of collectSourceFiles(SRC_DIR)) {
  const source = readFileSync(file, 'utf8');
  source.split('\n').forEach((line, index) => {
    if (line.trim().startsWith('//') || line.trim().startsWith('*')) return;
    for (const match of line.matchAll(HARDCODED_PATTERN)) {
      const text = match[1].trim();
      if (text.length >= 2) {
        findings.push({ file: relative(ROOT, file), line: index + 1, text });
      }
    }
  });
}

if (findings.length > 0) {
  console.log(`\n[提示] 检测到 ${findings.length} 处疑似硬编码中文文案：`);
  findings.forEach((f) => console.log(`  ${f.file}:${f.line}  ${f.text}`));
} else {
  console.log('硬编码中文文案检查：未发现 JSX 文本节点硬编码');
}

if (unusedKeys.length > 0) {
  console.log(`\n[提示] ${unusedKeys.length} 个词条键未被静态引用（可能为动态引用）：`);
  unusedKeys.forEach((key) => console.log(`  - ${key}`));
}

const failed =
  missingInEn.length > 0 ||
  missingInZh.length > 0 ||
  placeholderMismatch.length > 0 ||
  danglingKeys.length > 0;
console.log(`\n=== 校验结果：${failed ? 'FAIL' : 'PASS'} ===`);
process.exit(failed ? 1 : 0);
