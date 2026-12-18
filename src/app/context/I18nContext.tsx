/**
 * file: I18nContext.tsx
 * description: 国际化 React 上下文 — 提供语种状态、翻译函数与切换能力
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [i18n],[react],[store]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 桥接 @yyc3/i18n-core 的 I18nEngine 与 React 组件树，暴露 useI18n hook。
 *
 * details:
 * - 默认语种 zh-CN，可在界面中切换中文 / 英文，选择写入 localStorage
 * - 语种变更时同步 <html lang> 与 dir 属性，保证无障碍与屏幕阅读器正确发音
 * - useI18n 返回 t(key, params) 与当前语种
 *
 * dependencies: @yyc3/i18n-core, ../../i18n
 * exports: I18nProvider, useI18n, LOCALE_STORAGE_KEY
 * notes: 必须在 I18nProvider 内部使用 useI18n。
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LOCALE,
  isAppLocale,
  i18nEngine,
  type AppLocale,
} from '../../i18n';

/** localStorage 中保存语种偏好的键名 */
export const LOCALE_STORAGE_KEY = 'yyc3-dashboard:locale';

interface I18nContextValue {
  /** 当前语种 */
  locale: AppLocale;
  /** 翻译函数，支持 {param} 插值 */
  t: (key: string, params?: Record<string, string | number>) => string;
  /** 切换语种 */
  setLocale: (locale: AppLocale) => void;
  /** 是否为简体中文 */
  isZh: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

/** 读取已保存的语种偏好，非法值回退默认语种 */
function readStoredLocale(): AppLocale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isAppLocale(stored)) return stored;
  } catch {
    // 隐私模式或存储被禁用时忽略，使用默认语种
  }
  return DEFAULT_LOCALE;
}

/**
 * 国际化提供者。
 * @param children 子组件树
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>(() => {
    const initial = readStoredLocale();
    if (initial !== DEFAULT_LOCALE) {
      void i18nEngine.setLocale(initial);
    }
    return initial;
  });

  useEffect(() => {
    // 同步 html lang 与 dir 属性，保证无障碍与双向文本支持
    document.documentElement.lang = locale;
    document.documentElement.dir = 'ltr';
  }, [locale]);

  const setLocale = useCallback((next: AppLocale) => {
    if (!isAppLocale(next)) return;
    void i18nEngine.setLocale(next);
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // 存储不可用时仅内存切换
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: (key, params) => {
        if (!params) return i18nEngine.t(key);
        const stringParams: Record<string, string> = {};
        for (const [paramKey, paramValue] of Object.entries(params)) {
          stringParams[paramKey] = String(paramValue);
        }
        return i18nEngine.t(key, stringParams);
      },
      setLocale,
      isZh: locale === 'zh-CN',
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * 读取国际化上下文。
 * @throws 在 I18nProvider 外部调用时抛出错误。
 */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}
