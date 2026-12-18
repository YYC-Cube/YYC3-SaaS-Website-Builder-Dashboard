/**
 * file: proposal.ts
 * description: 方案与报价单纯函数生成模块 — 结构化文档、纯文本摘要与 mailto 链接
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [proposal],[export],[pure-function]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 将当前配置与报价组装为可打印、可复制、可通过邮件发送的方案文档。
 *
 * details:
 * - 不依赖 DOM / 浏览器 API，所有本地化标签由调用方传入，便于单元测试
 * - plainText 用于剪贴板复制与邮件正文；mailtoHref 对主题与正文做 URL 编码
 *
 * dependencies: 无
 * exports: ProposalLabels, ProposalSelection, ProposalQuoteView, ProposalDocument, buildProposal
 * notes: 邮件收件人留空，由用户在邮件客户端中填写，避免泄露或硬编码客户邮箱。
 */

export interface ProposalLabels {
  documentTitle: string;
  generatedAt: string;
  industry: string;
  template: string;
  theme: string;
  pages: string;
  features: string;
  basePrice: string;
  total: string;
  deposit: string;
  tier: string;
  timeline: string;
  estimatedDelivery: string;
  closing: string;
  emailSubject: string;
}

export interface ProposalSelection {
  industryLabel: string;
  templateName: string;
  themeLabel: string;
  pageLabels: readonly string[];
  featureItems: readonly { label: string; priceLabel: string }[];
}

export interface ProposalQuoteView {
  basePriceLabel: string;
  totalPriceLabel: string;
  depositLabel: string;
  approxUsdLabel: string;
  tierLabel: string;
  totalDaysLabel: string;
  timelineItems: readonly { label: string; daysLabel: string }[];
}

export interface ProposalDetail {
  label: string;
  value: string;
}

export interface ProposalDocument {
  title: string;
  generatedAtLine: string;
  details: ProposalDetail[];
  features: ProposalDetail[];
  pricing: ProposalDetail[];
  timeline: ProposalDetail[];
  closing: string;
  plainText: string;
  mailtoHref: string;
}

/**
 * 构建方案文档。
 * @param selection 已本地化的配置选择
 * @param quote 已格式化的报价与工期视图
 * @param labels 文档标题与字段标签
 * @param generatedAt 生成时间字符串（由调用方格式化，测试可注入固定值）
 */
export function buildProposal(
  selection: ProposalSelection,
  quote: ProposalQuoteView,
  labels: ProposalLabels,
  generatedAt: string,
): ProposalDocument {
  const details: ProposalDetail[] = [
    { label: labels.industry, value: selection.industryLabel },
    { label: labels.template, value: selection.templateName },
    { label: labels.theme, value: selection.themeLabel },
    { label: labels.pages, value: selection.pageLabels.join(' / ') || '—' },
  ];

  const features: ProposalDetail[] = selection.featureItems.map((item) => ({
    label: item.label,
    value: item.priceLabel,
  }));

  const pricing: ProposalDetail[] = [
    { label: labels.basePrice, value: quote.basePriceLabel },
    { label: labels.total, value: quote.totalPriceLabel },
    { label: labels.deposit, value: quote.depositLabel },
    { label: labels.tier, value: quote.tierLabel },
  ];

  const timeline: ProposalDetail[] = quote.timelineItems.map((item) => ({
    label: item.label,
    value: item.daysLabel,
  }));

  const generatedAtLine = `${labels.generatedAt}: ${generatedAt}`;

  const lines: string[] = [
    labels.documentTitle,
    generatedAtLine,
    '',
    ...details.map((d) => `${d.label}: ${d.value}`),
    '',
    `${labels.features}:`,
    ...(features.length > 0
      ? features.map((f) => `- ${f.label}: ${f.value}`)
      : ['- —']),
    '',
    `${labels.basePrice}: ${quote.basePriceLabel}`,
    `${labels.total}: ${quote.totalPriceLabel} (${quote.approxUsdLabel})`,
    `${labels.deposit}: ${quote.depositLabel}`,
    `${labels.tier}: ${quote.tierLabel}`,
    '',
    `${labels.timeline}:`,
    ...timeline.map((t) => `- ${t.label}: ${t.value}`),
    `${labels.estimatedDelivery}: ${quote.totalDaysLabel}`,
    '',
    labels.closing,
  ];

  const plainText = lines.join('\n');
  const subject = encodeURIComponent(labels.emailSubject);
  const body = encodeURIComponent(plainText);
  const mailtoHref = `mailto:?subject=${subject}&body=${body}`;

  return {
    title: labels.documentTitle,
    generatedAtLine,
    details,
    features,
    pricing,
    timeline,
    closing: labels.closing,
    plainText,
    mailtoHref,
  };
}
