/**
 * file: pricing.ts
 * description: 报价、工期与项目阶段计算的纯函数模块
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [pricing],[business-logic],[pure-function]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 将仪表盘的报价、交付工期与阶段拆分逻辑从视图层抽离，便于单测与复用。
 *
 * details:
 * - 基础价 ₹15,000，包含 3 个页面；超出页面按 ₹3,000/页计费
 * - 功能加价与加期来自功能目录（与界面展示一致）
 * - 交付工期 = 7 天基础 + 所选功能加期
 * - 时间线四阶段：设计与原型 3 天、开发实现 max(3, 总工期 - 6) 天、内容与 SEO（含 SEO 为 3 天，否则 1 天）、测试与上线 2 天
 * - 套餐档位：合计 < ₹25,000 为 starter；₹25,000–₹59,999 为 pro；≥ ₹60,000 为 enterprise
 *
 * dependencies: 无
 * exports: BASE_PRICE, BASE_DAYS, EXTRA_PAGE_PRICE, FEATURE_PRICING, calculateQuote, formatINR, formatINRCompact, getTier
 * notes: 仅包含确定性纯函数，不依赖 DOM / 浏览器 API。
 */

/** 基础网站价格（印度卢比 INR） */
export const BASE_PRICE = 15000;

/** 基础网站包含的页面数 */
export const BASE_PAGES = 3;

/** 超出的页面单价（INR） */
export const EXTRA_PAGE_PRICE = 3000;

/** 基础交付工期（天） */
export const BASE_DAYS = 7;

/** 估算美元汇率（INR → USD） */
export const USD_RATE = 84;

/** 功能目录：单价（INR）与加期（天） */
export const FEATURE_PRICING = {
  'WhatsApp Integration': { price: 2000, days: 1 },
  'Appointment Booking': { price: 8000, days: 4 },
  'Payment Gateway': { price: 10000, days: 5 },
  'Live Chat': { price: 5000, days: 2 },
  Chatbot: { price: 15000, days: 7 },
  SEO: { price: 6000, days: 3 },
  AEO: { price: 8000, days: 4 },
} as const;

export type FeatureId = keyof typeof FEATURE_PRICING;

export type TierId = 'starter' | 'pro' | 'enterprise';

export type TimelinePhaseId = 'design' | 'development' | 'contentSeo' | 'testing';

export interface TimelinePhase {
  id: TimelinePhaseId;
  days: number;
}

export interface QuoteInput {
  /** 已选页面数量 */
  pagesCount: number;
  /** 已选功能 ID 列表 */
  features: readonly string[];
}

export interface QuoteSummary {
  basePrice: number;
  pagePrice: number;
  featurePrice: number;
  totalPrice: number;
  /** 定金（总价 50%，四舍五入到整数 INR） */
  depositPrice: number;
  approxUsd: number;
  totalDays: number;
  tier: TierId;
  timeline: TimelinePhase[];
}

/** 根据总价判断套餐档位 */
export function getTier(totalPrice: number): TierId {
  if (totalPrice >= 60000) return 'enterprise';
  if (totalPrice >= 25000) return 'pro';
  return 'starter';
}

/**
 * 计算报价、工期与时间线阶段。
 * 未知功能 ID 会被忽略，避免脏数据导致 NaN。
 */
export function calculateQuote({ pagesCount, features }: QuoteInput): QuoteSummary {
  const safePages = Math.max(0, Math.floor(pagesCount));
  const validFeatures = features.filter(
    (id): id is FeatureId => id in FEATURE_PRICING,
  );

  const pagePrice = Math.max(0, safePages - BASE_PAGES) * EXTRA_PAGE_PRICE;
  const featurePrice = validFeatures.reduce(
    (sum, id) => sum + FEATURE_PRICING[id].price,
    0,
  );
  const totalPrice = BASE_PRICE + pagePrice + featurePrice;

  const extraDays = validFeatures.reduce(
    (sum, id) => sum + FEATURE_PRICING[id].days,
    0,
  );
  const totalDays = BASE_DAYS + extraDays;

  const timeline: TimelinePhase[] = [
    { id: 'design', days: 3 },
    { id: 'development', days: Math.max(3, totalDays - 6) },
    {
      id: 'contentSeo',
      days: validFeatures.includes('SEO') ? 3 : 1,
    },
    { id: 'testing', days: 2 },
  ];

  return {
    basePrice: BASE_PRICE,
    pagePrice,
    featurePrice,
    totalPrice,
    depositPrice: Math.round(totalPrice * DEPOSIT_RATE),
    approxUsd: Math.round(totalPrice / USD_RATE),
    totalDays,
    tier: getTier(totalPrice),
    timeline,
  };
}

/** 以印度卢比格式输出（千分位） */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** 以紧凑格式输出加价（例如 ₹8k） */
export function formatINRCompact(amount: number): string {
  return `₹${(amount / 1000).toFixed(0)}k`;
}

// ─── Currency & Deposit (Phase 1) ────────────────────────────────────────────

/** 支持的报价币种 */
export type Currency = 'INR' | 'USD' | 'EUR' | 'CNY';

/** 支持的币种列表（顺序用于选择器展示） */
export const CURRENCIES: readonly Currency[] = ['INR', 'USD', 'EUR', 'CNY'];

/** 1 单位目标币种对应的 INR 金额（用于从 INR 基准价换算） */
export const INR_PER_CURRENCY: Record<Currency, number> = {
  INR: 1,
  USD: 84,
  EUR: 92,
  CNY: 11.6,
};

/** 各币种符号 */
export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  CNY: '¥',
};

/** 各币种显示名称对应的 i18n 键（集中声明便于静态校验） */
export const CURRENCY_LABEL_KEYS: Record<Currency, string> = {
  INR: 'currency.INR',
  USD: 'currency.USD',
  EUR: 'currency.EUR',
  CNY: 'currency.CNY',
};

/** 定金比例（50%） */
export const DEPOSIT_RATE = 0.5;

/** 将 INR 金额换算为目标币种并四舍五入到整数 */
export function convertFromINR(amountINR: number, currency: Currency): number {
  const rate = INR_PER_CURRENCY[currency] ?? 1;
  return Math.round(amountINR / rate);
}

/** 以目标币种格式化金额（无小数，使用千分位） */
export function formatCurrency(amountINR: number, currency: Currency): string {
  const amount = convertFromINR(amountINR, currency);
  if (currency === 'INR') return `₹${amount.toLocaleString('en-IN')}`;
  return `${CURRENCY_SYMBOLS[currency]}${amount.toLocaleString('en-US')}`;
}

/** 以目标币种格式化紧凑金额（用于功能加价与档位标签） */
export function formatCurrencyCompact(amountINR: number, currency: Currency): string {
  const amount = convertFromINR(amountINR, currency);
  if (currency === 'INR') return `₹${Math.round(amount / 1000)}k`;
  if (amount >= 1000) return `${CURRENCY_SYMBOLS[currency]}${(amount / 1000).toFixed(1)}k`;
  return `${CURRENCY_SYMBOLS[currency]}${amount}`;
}
