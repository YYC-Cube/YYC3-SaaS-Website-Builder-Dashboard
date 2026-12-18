/**
 * file: i18n.test.ts
 * description: 国际化词条一致性与引擎行为单元测试
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[i18n],[unit]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 校验中英词条键、占位符与空闲值，并验证默认中文、切换英文与插值行为。
 *
 * dependencies: vitest, @yyc3/i18n-core/browser, ../index
 * exports: 无
 * notes: 每个用例使用独立引擎实例，避免测试间状态污染。
 */

import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  LOCALE_MESSAGES,
  SUPPORTED_APP_LOCALES,
  createI18nEngine,
  flattenMessages,
  i18nEngine,
  isAppLocale,
  registerLocaleMessages,
} from '../index';

describe('locale tables', () => {
  it('ship the expected supported locales with Chinese as default', () => {
    expect(DEFAULT_LOCALE).toBe('zh-CN');
    expect([...SUPPORTED_APP_LOCALES]).toEqual(['zh-CN', 'en']);
    expect(isAppLocale('zh-CN')).toBe(true);
    expect(isAppLocale('en')).toBe(true);
    expect(isAppLocale('fr')).toBe(false);
  });

  it('keeps zh-CN and en keys and placeholders in exact parity', () => {
    const zhFlat = flattenMessages(LOCALE_MESSAGES['zh-CN'] as unknown as Record<string, unknown>);
    const enFlat = flattenMessages(LOCALE_MESSAGES.en as unknown as Record<string, unknown>);
    const zhKeys = Object.keys(zhFlat).sort();
    const enKeys = Object.keys(enFlat).sort();
    expect(zhKeys).toEqual(enKeys);
    expect(zhKeys.length).toBeGreaterThan(100);

    const placeholderPattern = /\{(\w+)\}/g;
    for (const key of zhKeys) {
      const zhValue = zhFlat[key];
      const enValue = enFlat[key];
      expect(zhValue.trim().length, `${key} zh-CN must not be empty`).toBeGreaterThan(0);
      expect(enValue.trim().length, `${key} en must not be empty`).toBeGreaterThan(0);
      const zhPlaceholders = [...zhValue.matchAll(placeholderPattern)].map((m) => m[1]).sort();
      const enPlaceholders = [...enValue.matchAll(placeholderPattern)].map((m) => m[1]).sort();
      expect(zhPlaceholders, `${key} placeholders`).toEqual(enPlaceholders);
    }
  });
});

describe('I18nEngine integration', () => {
  it('defaults to Simplified Chinese and translates static keys', () => {
    const engine = createI18nEngine();
    expect(engine.t('common.brand')).toBe('YYC³');
    expect(engine.t('common.productName')).toBe('智能建站工作台');
    expect(engine.t('pricing.total')).toBe('总计');
  });

  it('interpolates {placeholder} parameters', () => {
    const engine = createI18nEngine();
    expect(
      engine.t('configuration.summary', { pages: '4', features: '2' }),
    ).toBe('4 个页面 · 2 项功能');
    expect(engine.t('timeline.days', { days: '11' })).toBe('11 天');
  });

  it('switches to English and back to Chinese', async () => {
    const engine = createI18nEngine();
    await engine.setLocale('en');
    expect(engine.t('common.productName')).toBe('Website Builder');
    expect(engine.t('pricing.total')).toBe('Total');
    expect(engine.t('configuration.summary', { pages: '4', features: '2' })).toBe(
      '4 pages · 2 features',
    );

    await engine.setLocale('zh-CN');
    expect(engine.t('common.productName')).toBe('智能建站工作台');
  });
});

describe('locale utilities', () => {
  it('flattens nested locale objects into dotted keys', () => {
    expect(
      flattenMessages({
        nested: { greeting: 'hello', deep: { label: 'YYC³' } },
        top: 'value',
      }),
    ).toEqual({
      'nested.greeting': 'hello',
      'nested.deep.label': 'YYC³',
      top: 'value',
    });
  });

  it('merges runtime locale overrides without dropping existing keys', async () => {
    await i18nEngine.setLocale('en');
    registerLocaleMessages('en', { runtime: { banner: 'Runtime Override' } });
    expect(i18nEngine.t('runtime.banner')).toBe('Runtime Override');

    registerLocaleMessages('en', { runtime: { banner: 'Updated Override' } });
    expect(i18nEngine.t('runtime.banner')).toBe('Updated Override');
    expect(i18nEngine.t('common.productName')).toBe('Website Builder');

    await i18nEngine.setLocale('zh-CN');
  });
});
