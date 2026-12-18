/**
 * file: preferences.ts
 * description: 工作台配置持久化与分享 — localStorage 读写、URL 编码分享与配置校验
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [config],[persistence],[share],[pure-function]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 提供 DashboardConfig 的默认值、校验清洗、base64url 编解码、分享链接构建与存储读写。
 *
 * details:
 * - 读取优先级：URL ?c= 分享参数 > localStorage 配置 > 默认配置
 * - 所有外部输入（URL / localStorage）统一经过 sanitizeConfig 校验，防止脏数据
 * - 编码使用 ASCII JSON + base64url，不依赖 Node Buffer，浏览器与测试环境通用
 *
 * dependencies: ./pricing, ../data/catalog
 * exports: DashboardConfig, DEFAULT_CONFIG, CONFIG_STORAGE_KEY, sanitizeConfig, encodeConfig, decodeConfig, readUrlConfig, buildShareUrl, readStoredConfig, writeStoredConfig, clearStoredConfig, loadInitialConfig
 * notes: 仅在浏览器环境访问 localStorage / window；SSR 环境下安全回退默认配置。
 */

import {
  industries,
  colorThemes,
  pages as pageCatalog,
  features as featureCatalog,
  templates,
  type Industry,
  type ColorTheme,
  type Page,
  type Feature,
} from '../data/catalog';
import { CURRENCIES, type Currency } from './pricing';

export const CONFIG_VERSION = 1 as const;

/** localStorage 中保存工作台配置的键名 */
export const CONFIG_STORAGE_KEY = 'yyc3-dashboard:config';

export interface DashboardConfig {
  version: 1;
  industry: Industry;
  templateId: number;
  color: ColorTheme;
  customColor: string;
  pages: Page[];
  features: Feature[];
  currency: Currency;
}

export const DEFAULT_CONFIG: DashboardConfig = {
  version: CONFIG_VERSION,
  industry: 'Doctor',
  templateId: 1,
  color: 'Blue',
  customColor: '#6366F1',
  pages: ['Home', 'About', 'Services'],
  features: ['WhatsApp Integration', 'SEO'],
  currency: 'INR',
};

const VALID_INDUSTRIES = new Set<string>(industries.map((item) => item.id));
const VALID_COLORS = new Set<string>(colorThemes.map((item) => item.id));
const VALID_TEMPLATE_IDS = new Set<number>(templates.map((item) => item.id));
const VALID_PAGES = new Set<string>(pageCatalog.map((item) => item.id));
const VALID_FEATURES = new Set<string>(featureCatalog.map((item) => item.id));
const VALID_CURRENCIES = new Set<string>(CURRENCIES);
const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

function uniqueValid<T extends string>(value: unknown, valid: Set<string>): T[] | null {
  if (!Array.isArray(value)) return null;
  const result: T[] = [];
  for (const item of value) {
    if (typeof item === 'string' && valid.has(item) && !result.includes(item as T)) {
      result.push(item as T);
    }
  }
  return result;
}

/**
 * 校验并清洗配置对象；任何非法字段回退默认值。
 */
export function sanitizeConfig(value: unknown): DashboardConfig {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ...DEFAULT_CONFIG, pages: [...DEFAULT_CONFIG.pages], features: [...DEFAULT_CONFIG.features] };
  }
  const raw = value as Record<string, unknown>;

  const industry =
    typeof raw.industry === 'string' && VALID_INDUSTRIES.has(raw.industry)
      ? (raw.industry as Industry)
      : DEFAULT_CONFIG.industry;
  const color =
    typeof raw.color === 'string' && VALID_COLORS.has(raw.color)
      ? (raw.color as ColorTheme)
      : DEFAULT_CONFIG.color;
  const templateId =
    typeof raw.templateId === 'number' && VALID_TEMPLATE_IDS.has(raw.templateId)
      ? raw.templateId
      : DEFAULT_CONFIG.templateId;
  const customColor =
    typeof raw.customColor === 'string' && HEX_COLOR_PATTERN.test(raw.customColor)
      ? raw.customColor
      : DEFAULT_CONFIG.customColor;
  const currency =
    typeof raw.currency === 'string' && VALID_CURRENCIES.has(raw.currency)
      ? (raw.currency as Currency)
      : DEFAULT_CONFIG.currency;
  const pages = uniqueValid<Page>(raw.pages, VALID_PAGES);
  const features = uniqueValid<Feature>(raw.features, VALID_FEATURES);

  return {
    version: CONFIG_VERSION,
    industry,
    templateId,
    color,
    customColor,
    pages: pages ?? [...DEFAULT_CONFIG.pages],
    features: features ?? [...DEFAULT_CONFIG.features],
    currency,
  };
}

function encodeBase64Url(text: string): string {
  return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(encoded: string): string {
  const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  return atob(padded);
}

/** 将配置编码为 URL 安全的 base64url 字符串 */
export function encodeConfig(config: DashboardConfig): string {
  return encodeBase64Url(JSON.stringify(sanitizeConfig(config)));
}

/** 解码配置分享串；非法输入返回 null */
export function decodeConfig(encoded: string | null | undefined): DashboardConfig | null {
  if (!encoded) return null;
  try {
    const parsed: unknown = JSON.parse(decodeBase64Url(encoded));
    return sanitizeConfig(parsed);
  } catch {
    return null;
  }
}

/** 从查询字符串（?c=...）读取分享配置 */
export function readUrlConfig(search: string): DashboardConfig | null {
  try {
    const params = new URLSearchParams(search);
    return decodeConfig(params.get('c'));
  } catch {
    return null;
  }
}

/** 构建包含配置分享参数的完整 URL（去除已有查询参数） */
export function buildShareUrl(baseUrl: string, config: DashboardConfig): string {
  const [base] = baseUrl.split('?');
  return `${base}?c=${encodeConfig(config)}`;
}

/** 从 localStorage 读取配置 */
export function readStoredConfig(): DashboardConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return null;
    return sanitizeConfig(JSON.parse(raw));
  } catch {
    return null;
  }
}

/** 写入配置到 localStorage（存储不可用时静默降级） */
export function writeStoredConfig(config: DashboardConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(sanitizeConfig(config)));
  } catch {
    // 隐私模式或存储配额不足时忽略
  }
}

/** 清除已保存配置 */
export function clearStoredConfig(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {
    // 忽略存储不可用
  }
}

/**
 * 加载初始配置：URL 分享参数优先，其次 localStorage，最后默认配置。
 */
export function loadInitialConfig(): DashboardConfig {
  if (typeof window !== 'undefined') {
    const fromUrl = readUrlConfig(window.location.search);
    if (fromUrl) return fromUrl;
    const stored = readStoredConfig();
    if (stored) return stored;
  }
  return { ...DEFAULT_CONFIG, pages: [...DEFAULT_CONFIG.pages], features: [...DEFAULT_CONFIG.features] };
}
