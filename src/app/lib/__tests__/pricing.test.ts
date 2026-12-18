/**
 * file: pricing.test.ts
 * description: 报价、工期与套餐档位纯函数单元测试
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[pricing],[unit]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 覆盖默认配置、加页加功能、企业档、未知功能忽略与金额格式化。
 *
 * dependencies: vitest, ../pricing
 * exports: 无
 * notes: 断言与界面展示口径一致（INR 卢比）。
 */

import { describe, expect, it } from 'vitest';
import {
  BASE_DAYS,
  BASE_PRICE,
  calculateQuote,
  convertFromINR,
  formatCurrency,
  formatCurrencyCompact,
  formatINR,
  formatINRCompact,
  getTier,
} from '../pricing';

describe('calculateQuote', () => {
  it('computes the base quote for 3 pages and no features', () => {
    const quote = calculateQuote({ pagesCount: 3, features: [] });
    expect(quote.basePrice).toBe(BASE_PRICE);
    expect(quote.pagePrice).toBe(0);
    expect(quote.featurePrice).toBe(0);
    expect(quote.totalPrice).toBe(15000);
    expect(quote.approxUsd).toBe(179);
    expect(quote.totalDays).toBe(BASE_DAYS);
    expect(quote.tier).toBe('starter');
    expect(quote.timeline).toEqual([
      { id: 'design', days: 3 },
      { id: 'development', days: 3 },
      { id: 'contentSeo', days: 1 },
      { id: 'testing', days: 2 },
    ]);
  });

  it('computes the default dashboard selection (WhatsApp + SEO, 3 pages)', () => {
    const quote = calculateQuote({
      pagesCount: 3,
      features: ['WhatsApp Integration', 'SEO'],
    });
    expect(quote.featurePrice).toBe(8000);
    expect(quote.totalPrice).toBe(23000);
    expect(quote.totalDays).toBe(11);
    expect(quote.tier).toBe('starter');
    expect(quote.timeline.find((p) => p.id === 'development')?.days).toBe(5);
    expect(quote.timeline.find((p) => p.id === 'contentSeo')?.days).toBe(3);
  });

  it('charges extra pages beyond the base package and selects the pro tier', () => {
    const quote = calculateQuote({
      pagesCount: 5,
      features: ['WhatsApp Integration', 'SEO'],
    });
    expect(quote.pagePrice).toBe(6000);
    expect(quote.totalPrice).toBe(29000);
    expect(quote.tier).toBe('pro');
    expect(quote.approxUsd).toBe(345);
  });

  it('selects the enterprise tier for large configurations', () => {
    const quote = calculateQuote({
      pagesCount: 7,
      features: ['Chatbot', 'Payment Gateway', 'SEO', 'AEO'],
    });
    expect(quote.totalPrice).toBe(66000);
    expect(quote.totalDays).toBe(26);
    expect(quote.timeline.find((p) => p.id === 'development')?.days).toBe(20);
    expect(quote.tier).toBe('enterprise');
  });

  it('ignores unknown feature ids and never produces a negative page price', () => {
    const quote = calculateQuote({
      pagesCount: 1,
      features: ['Unknown Feature'],
    });
    expect(quote.pagePrice).toBe(0);
    expect(quote.featurePrice).toBe(0);
    expect(quote.totalPrice).toBe(BASE_PRICE);
    expect(Number.isFinite(quote.totalPrice)).toBe(true);
  });
});

describe('getTier boundaries', () => {
  it('maps totals to starter / pro / enterprise', () => {
    expect(getTier(24999)).toBe('starter');
    expect(getTier(25000)).toBe('pro');
    expect(getTier(59999)).toBe('pro');
    expect(getTier(60000)).toBe('enterprise');
  });
});

describe('currency formatting', () => {
  it('formats INR with thousands separators', () => {
    expect(formatINR(15000)).toBe('₹15,000');
    expect(formatINR(23000)).toBe('₹23,000');
  });

  it('formats compact feature surcharges', () => {
    expect(formatINRCompact(2000)).toBe('₹2k');
    expect(formatINRCompact(15000)).toBe('₹15k');
  });
});


describe('deposit and currency conversion', () => {
  it('includes a 50% deposit in the quote summary', () => {
    const quote = calculateQuote({ pagesCount: 3, features: ['WhatsApp Integration', 'SEO'] });
    expect(quote.totalPrice).toBe(23000);
    expect(quote.depositPrice).toBe(11500);
    const odd = calculateQuote({ pagesCount: 4, features: ['SEO'] });
    expect(odd.totalPrice).toBe(24000);
    expect(odd.depositPrice).toBe(12000);
  });

  it('converts INR amounts into supported currencies', () => {
    expect(convertFromINR(15000, 'INR')).toBe(15000);
    expect(convertFromINR(15000, 'USD')).toBe(179);
    expect(convertFromINR(15000, 'EUR')).toBe(163);
    expect(convertFromINR(15000, 'CNY')).toBe(1293);
  });

  it('formats quote amounts per currency', () => {
    expect(formatCurrency(15000, 'INR')).toBe('₹15,000');
    expect(formatCurrency(15000, 'USD')).toBe('$179');
    expect(formatCurrency(15000, 'EUR')).toBe('€163');
    expect(formatCurrency(15000, 'CNY')).toBe('¥1,293');
    expect(formatCurrency(23000, 'USD')).toBe('$274');
  });

  it('formats compact surcharge and tier labels per currency', () => {
    expect(formatCurrencyCompact(2000, 'INR')).toBe('₹2k');
    expect(formatCurrencyCompact(2000, 'USD')).toBe('$24');
    expect(formatCurrencyCompact(15000, 'USD')).toBe('$179');
    expect(formatCurrencyCompact(75000, 'INR')).toBe('₹75k');
    expect(formatCurrencyCompact(75000, 'EUR')).toBe('€815');
    expect(formatCurrencyCompact(75000, 'CNY')).toBe('¥6.5k');
  });
});
