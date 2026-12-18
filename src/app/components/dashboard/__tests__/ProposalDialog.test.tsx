/**
 * file: ProposalDialog.test.tsx
 * description: 方案对话框静态渲染冒烟测试
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[dialog],[smoke]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 验证打开状态下对话框可达性属性、方案内容与打印/复制/邮件入口。
 *
 * dependencies: vitest, react-dom/server, react, ./ProposalDialog, ../context/I18nContext, ../lib/proposal
 * exports: 无
 * notes: 服务端渲染不执行 useEffect，交互由手工验收与后续 jsdom 测试补齐。
 */

import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nProvider } from '../../../context/I18nContext';
import { buildProposal } from '../../../lib/proposal';
import { ProposalDialog } from '../ProposalDialog';

const proposal = buildProposal(
  {
    industryLabel: '医生',
    templateName: 'Clarity',
    themeLabel: '海洋蓝',
    pageLabels: ['首页', '关于我们'],
    featureItems: [{ label: 'WhatsApp 集成', priceLabel: '₹2,000' }],
  },
  {
    basePriceLabel: '₹15,000',
    totalPriceLabel: '₹17,000',
    depositLabel: '₹8,500',
    approxUsdLabel: '≈ $202 USD',
    tierLabel: '入门版',
    totalDaysLabel: '8 天',
    timelineItems: [{ label: '设计与原型', daysLabel: '3 天' }],
  },
  {
    documentTitle: '网站搭建方案与报价单',
    generatedAt: '生成时间',
    industry: '行业',
    template: '模板',
    theme: '配色主题',
    pages: '页面',
    features: '功能',
    basePrice: '基础网站',
    total: '总计',
    deposit: '定金（50%）',
    tier: '套餐档位',
    timeline: '项目周期',
    estimatedDelivery: '预计交付',
    closing: '最终价格以双方确认后的合同为准。',
    emailSubject: 'YYC³ 网站搭建方案与报价',
  },
  '2026-12-18',
);

describe('ProposalDialog', () => {
  it('renders nothing when closed', () => {
    const html = renderToStaticMarkup(
      <I18nProvider>
        <ProposalDialog open={false} intent="preview" proposal={proposal} onClose={() => undefined} />
      </I18nProvider>,
    );
    expect(html).toBe('');
  });

  it('renders accessible dialog content and actions when open', () => {
    const html = renderToStaticMarkup(
      <I18nProvider>
        <ProposalDialog
          open
          intent="preview"
          proposal={proposal}
          shareUrl="http://localhost:8443/?c=eyJ0ZXN0Ijp0cnVlfQ"
          onClose={() => undefined}
        />
      </I18nProvider>,
    );
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('id="proposal-dialog-title"');
    expect(html).toContain('id="proposal-print-area"');
    expect(html).toContain('网站搭建方案与报价单');
    expect(html).toContain('打印 / 另存为 PDF');
    expect(html).toContain('复制报价文本');
    expect(html).toContain('通过邮件发送');
    expect(html).toContain('复制分享链接');
    expect(html).toContain('mailto:?subject=');
    expect(html).toContain('定金（50%）');
  });
});
