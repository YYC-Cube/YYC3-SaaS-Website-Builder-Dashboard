/**
 * file: index.ts
 * description: 国际化引擎装配层 — 基于 @yyc3/i18n-core 的单例与词条注册
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [i18n],[config],[service]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 创建 I18nEngine 单例并注册 zh-CN / en 嵌套词条，默认语种为简体中文。
 *
 * details:
 * - 使用 @yyc3/i18n-core/browser 入口，避免引入 Node 专属模块导致浏览器构建失败
 * - 默认语种固定为 zh-CN（当前语种：中文），英文作为备选与回退语种
 * - 引擎按点号路径遍历嵌套对象查找词条，因此注册原始嵌套对象，不做扁平化
 *
 * dependencies: @yyc3/i18n-core
 * exports: i18nEngine, DEFAULT_LOCALE, SUPPORTED_APP_LOCALES, LOCALE_MESSAGES, createI18nEngine, registerLocaleMessages, isAppLocale, flattenMessages
 * notes: 若 @yyc3/i18n-core 升级，须同步校验无 Node 内置模块进入浏览器构建产物。
 */

// 使用 /browser 子路径入口：主入口 ./dist/index.js 含 node:crypto 与 node:timers 等
// Node 内置模块，直接用于 Vite 浏览器构建会失败。
import { I18nEngine } from '@yyc3/i18n-core/browser';
import type { Locale, TranslationMap } from '@yyc3/i18n-core/browser';
import zhCN from './locales/zh-CN';
import enUS from './locales/en-US';

/** 应用默认语种（当前语种：中文） */
export const DEFAULT_LOCALE = 'zh-CN' as const;

/** 应用支持的语种列表 — 与 @yyc3/i18n-core 的 Locale 联合类型对齐 */
export const SUPPORTED_APP_LOCALES = ['zh-CN', 'en'] as const;

export type AppLocale = (typeof SUPPORTED_APP_LOCALES)[number];

/** 嵌套词条对象 → 空格分隔的路径扁平化（用于覆盖率统计与测试比较） */
export function flattenMessages(
  source: Record<string, unknown>,
  prefix = '',
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(source)) {
    const path = prefix ? `${prefix}.${key}` : key;

    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenMessages(value as Record<string, unknown>, path));
    } else {
      result[path] = String(value);
    }
  }

  return result;
}

/** 各语种的嵌套词条映射（直接注册到引擎） */
export const LOCALE_MESSAGES: Record<AppLocale, TranslationMap> = {
  'zh-CN': zhCN as unknown as TranslationMap,
  en: enUS as unknown as TranslationMap,
};

/** 深合并词条对象（用于运行时补充或覆盖） */
function deepMerge(
  base: Record<string, unknown>,
  patch: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    const current = result[key];
    if (
      value !== null &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      current !== null &&
      typeof current === 'object' &&
      !Array.isArray(current)
    ) {
      result[key] = deepMerge(
        current as Record<string, unknown>,
        value as Record<string, unknown>,
      );
    } else {
      result[key] = value;
    }
  }
  return result;
}

/**
 * 创建并配置全局 i18n 引擎单例。
 * 默认语种 zh-CN，英文作为回退语种，缺失键直接回显便于排查。
 */
export function createI18nEngine(): I18nEngine {
  const engine = new I18nEngine({
    locale: DEFAULT_LOCALE,
    fallbackLocale: 'en',
    debug: import.meta.env.DEV,
    missingKeyHandler: (key: string) => `[i18n:missing] ${key}`,
  });

  for (const locale of SUPPORTED_APP_LOCALES) {
    engine.registerTranslation(locale as Locale, LOCALE_MESSAGES[locale]);
  }

  return engine;
}

/** 全局 i18n 引擎实例 */
export const i18nEngine = createI18nEngine();

/**
 * 注册或覆盖某个语种的词条（用于 OTA 热更新或运行时补充）。
 */
export function registerLocaleMessages(
  locale: AppLocale,
  messages: Record<string, unknown>,
): void {
  const existing =
    (i18nEngine.getTranslations(locale as Locale) as Record<string, unknown> | undefined) ?? {};
  const merged = deepMerge(existing, messages);
  i18nEngine.registerTranslation(locale as Locale, merged as TranslationMap);
}

/** 判断字符串是否为应用支持的语种 */
export function isAppLocale(value: string): value is AppLocale {
  return (SUPPORTED_APP_LOCALES as readonly string[]).includes(value);
}
