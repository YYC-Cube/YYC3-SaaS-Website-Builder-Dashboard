/**
 * file: proposal.test.ts
 * description: 方案与报价单生成纯函数单元测试
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[proposal],[unit]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 覆盖结构化字段、纯文本摘要、mailto 编码与空功能/空页面兜底。
 *
 * dependencies: vitest, ../proposal
 * exports: 无
 * notes: 使用固定时间与固定标签，保证断言确定。
 */

import { describe, expect, it } from 'vitest';
import {
  buildProposal,
  type ProposalLabels,
  type ProposalQuoteView,
  type ProposalSelection,
} from '../proposal';

const labels: ProposalLabels = {
  documentTitle: 'Website Proposal & Quotation',
  generatedAt: 'Generated at',
  industry: 'Industry',
  template: 'Template',
  theme: 'Color theme',
  pages: 'Pages',
  features: 'Features',
  basePrice: 'Base website',
  total: 'Total',
  deposit: 'Deposit (50%)',
  tier: 'Package tier',
  timeline: 'Project timeline',
  estimatedDelivery: 'Estimated delivery',
  closing: 'Final pricing is subject to a signed agreement.',
  emailSubject: 'YYC³ Website Proposal & Quotation',
};

const selection: ProposalSelection = {
  industryLabel: 'Doctor',
  templateName: 'Clarity',
  themeLabel: 'Ocean Blue',
  pageLabels: ['Home', 'About', 'Services'],
  featureItems: [
    { label: 'WhatsApp Integration', priceLabel: '₹2,000' },
    { label: 'SEO', priceLabel: '₹6,000' },
  ],
};

const quote: ProposalQuoteView = {
  basePriceLabel: '₹15,000',
  totalPriceLabel: '₹23,000',
  depositLabel: '₹11,500',
  approxUsdLabel: '≈ $274 USD',
  tierLabel: 'Starter',
  totalDaysLabel: '11 days',
  timelineItems: [
    { label: 'Design & Prototyping', daysLabel: '3 days' },
    { label: 'Development', daysLabel: '5 days' },
  ],
};

describe('buildProposal', () => {
  it('builds structured details, features, pricing and timeline', () => {
    const doc = buildProposal(selection, quote, labels, 'Dec 18, 2026');
    expect(doc.title).toBe('Website Proposal & Quotation');
    expect(doc.generatedAtLine).toBe('Generated at: Dec 18, 2026');
    expect(doc.details).toEqual([
      { label: 'Industry', value: 'Doctor' },
      { label: 'Template', value: 'Clarity' },
      { label: 'Color theme', value: 'Ocean Blue' },
      { label: 'Pages', value: 'Home / About / Services' },
    ]);
    expect(doc.features).toHaveLength(2);
    expect(doc.pricing).toEqual([
      { label: 'Base website', value: '₹15,000' },
      { label: 'Total', value: '₹23,000' },
      { label: 'Deposit (50%)', value: '₹11,500' },
      { label: 'Package tier', value: 'Starter' },
    ]);
    expect(doc.timeline).toHaveLength(2);
    expect(doc.closing).toBe(labels.closing);
  });

  it('renders a readable plain-text summary for clipboard and email body', () => {
    const doc = buildProposal(selection, quote, labels, 'Dec 18, 2026');
    expect(doc.plainText).toContain('Website Proposal & Quotation');
    expect(doc.plainText).toContain('Generated at: Dec 18, 2026');
    expect(doc.plainText).toContain('Industry: Doctor');
    expect(doc.plainText).toContain('- WhatsApp Integration: ₹2,000');
    expect(doc.plainText).toContain('Total: ₹23,000 (≈ $274 USD)');
    expect(doc.plainText).toContain('Deposit (50%): ₹11,500');
    expect(doc.plainText).toContain('- Development: 5 days');
    expect(doc.plainText).toContain('Estimated delivery: 11 days');
    expect(doc.plainText.endsWith(labels.closing)).toBe(true);
  });

  it('encodes subject and body into a recipient-free mailto link', () => {
    const doc = buildProposal(selection, quote, labels, 'Dec 18, 2026');
    expect(doc.mailtoHref.startsWith('mailto:?subject=')).toBe(true);
    expect(doc.mailtoHref).toContain(encodeURIComponent(labels.emailSubject));
    expect(doc.mailtoHref).toContain(encodeURIComponent(doc.plainText));
    expect(decodeURIComponent(doc.mailtoHref.split('&body=')[1])).toBe(doc.plainText);
  });

  it('falls back gracefully when no pages or features are selected', () => {
    const doc = buildProposal(
      { ...selection, pageLabels: [], featureItems: [] },
      quote,
      labels,
      'Dec 18, 2026',
    );
    expect(doc.details.find((item) => item.label === 'Pages')?.value).toBe('—');
    expect(doc.features).toEqual([]);
    expect(doc.plainText).toContain('Features:\n- —');
  });
});
