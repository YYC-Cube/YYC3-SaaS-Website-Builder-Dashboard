/**
 * file: preferences.test.ts
 * description: 配置持久化、分享链接编解码与校验清洗单元测试
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[config],[preferences]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 覆盖默认配置、sanitizeConfig 容错、base64url 往返、URL 参数读取与分享链接构建。
 *
 * dependencies: vitest, ../preferences
 * exports: 无
 * notes: 纯函数测试运行于 node 环境，不依赖 localStorage。
 */

import { describe, expect, it } from 'vitest';
import {
  CONFIG_STORAGE_KEY,
  DEFAULT_CONFIG,
  buildShareUrl,
  decodeConfig,
  encodeConfig,
  readUrlConfig,
  sanitizeConfig,
} from '../preferences';

describe('sanitizeConfig', () => {
  it('returns defaults for invalid input', () => {
    expect(sanitizeConfig(null)).toEqual(DEFAULT_CONFIG);
    expect(sanitizeConfig('oops')).toEqual(DEFAULT_CONFIG);
    expect(sanitizeConfig([])).toEqual(DEFAULT_CONFIG);
  });

  it('keeps valid fields and repairs invalid ones', () => {
    const config = sanitizeConfig({
      industry: 'Hotel',
      templateId: 4,
      color: 'Custom',
      customColor: '#FF3366',
      pages: ['Home', 'Blog', 'Unknown', 'Blog'],
      features: ['SEO', 'Chatbot', 'Bogus'],
      currency: 'USD',
    });
    expect(config).toEqual({
      version: 1,
      industry: 'Hotel',
      templateId: 4,
      color: 'Custom',
      customColor: '#FF3366',
      pages: ['Home', 'Blog'],
      features: ['SEO', 'Chatbot'],
      currency: 'USD',
    });
  });

  it('falls back on unknown enum values and malformed color', () => {
    const config = sanitizeConfig({
      industry: 'Alien',
      templateId: 99,
      color: 'Neon',
      customColor: 'not-a-color',
      pages: 'Home',
      features: null,
      currency: 'GBP',
    });
    expect(config.industry).toBe(DEFAULT_CONFIG.industry);
    expect(config.templateId).toBe(DEFAULT_CONFIG.templateId);
    expect(config.color).toBe(DEFAULT_CONFIG.color);
    expect(config.customColor).toBe(DEFAULT_CONFIG.customColor);
    expect(config.pages).toEqual(DEFAULT_CONFIG.pages);
    expect(config.features).toEqual(DEFAULT_CONFIG.features);
    expect(config.currency).toBe(DEFAULT_CONFIG.currency);
  });

  it('accepts empty arrays as an intentional selection', () => {
    const config = sanitizeConfig({ ...DEFAULT_CONFIG, pages: [], features: [] });
    expect(config.pages).toEqual([]);
    expect(config.features).toEqual([]);
  });
});

describe('config share encoding', () => {
  it('round-trips a configuration through base64url', () => {
    const source = {
      ...DEFAULT_CONFIG,
      industry: 'Restaurant' as const,
      color: 'Black Gold' as const,
      pages: ['Home', 'Contact'] as const,
      features: ['AEO', 'Live Chat'] as const,
      currency: 'CNY' as const,
    };
    const encoded = encodeConfig({ ...source, pages: [...source.pages], features: [...source.features] });
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodeConfig(encoded)).toEqual({
      ...source,
      pages: [...source.pages],
      features: [...source.features],
    });
  });

  it('returns null for invalid or empty encoded values', () => {
    expect(decodeConfig('')).toBeNull();
    expect(decodeConfig(null)).toBeNull();
    expect(decodeConfig('@@@not-base64@@@')).toBeNull();
    expect(decodeConfig('bm90LWpzb24')).toBeNull();
  });

  it('reads config from URL search params', () => {
    const config = { ...DEFAULT_CONFIG, industry: 'Hotel' as const, currency: 'EUR' as const };
    const search = `?utm=test&c=${encodeConfig(config)}`;
    expect(readUrlConfig(search)).toEqual(config);
    expect(readUrlConfig('?foo=bar')).toBeNull();
    expect(readUrlConfig('')).toBeNull();
  });

  it('builds a share URL and replaces any existing query string', () => {
    const config = { ...DEFAULT_CONFIG, industry: 'School' as const };
    const url = buildShareUrl('https://example.test/app/?old=1', config);
    expect(url.startsWith('https://example.test/app/?c=')).toBe(true);
    expect(readUrlConfig(new URL(url).search)).toEqual(config);
    expect(CONFIG_STORAGE_KEY).toBe('yyc3-dashboard:config');
  });
});
