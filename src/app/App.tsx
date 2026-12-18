/**
 * file: App.tsx
 * description: YYC³ SaaS 智能建站工作台主界面 — 状态编排、持久化与布局组合
 * author: YYC³ Team
 * version: v3.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [dashboard],[website-builder],[i18n],[responsive]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 管理配置、币种、抽屉与提案状态，组合顶栏、侧栏、预览、报价与提案对话框。
 *
 * details:
 * - 业务数据位于 src/app/data/catalog.ts；报价/方案纯函数位于 src/app/lib/
 * - 配置持久化与 URL 分享位于 src/app/lib/preferences.ts（URL ?c= 优先）
 * - 响应式：<lg 侧栏为抽屉，<xl 主区域单列堆叠
 *
 * dependencies: react, lucide-react, ./components/dashboard/*, ./context/I18nContext, ./data/catalog, ./lib/pricing, ./lib/proposal, ./lib/preferences
 * exports: default App
 * notes: 演示状态保存在浏览器 localStorage 与 URL 参数中，不发起上传请求。
 */

import { useEffect, useState } from 'react';
import { Globe, Star } from 'lucide-react';
import { useI18n } from './context/I18nContext';
import {
  INDUSTRY_MESSAGE_KEYS,
  INDUSTRY_SLUGS,
  COLOR_THEME_MESSAGE_KEYS,
  PAGE_MESSAGE_KEYS,
  FEATURE_MESSAGE_KEYS,
  PHASE_MESSAGE_KEYS,
  colorThemes,
  templates,
  type Industry,
  type ColorTheme,
  type Page,
  type Feature,
  type PreviewMode,
  type ProposalIntent,
} from './data/catalog';
import {
  FEATURE_PRICING,
  calculateQuote,
  formatCurrency,
  formatCurrencyCompact,
  getTier,
  type Currency,
} from './lib/pricing';
import { buildProposal } from './lib/proposal';
import {
  DEFAULT_CONFIG,
  buildShareUrl,
  clearStoredConfig,
  loadInitialConfig,
  writeStoredConfig,
  type DashboardConfig,
} from './lib/preferences';
import { Header } from './components/dashboard/Header';
import { Sidebar } from './components/dashboard/Sidebar';
import { PreviewToolbar } from './components/dashboard/PreviewToolbar';
import { WebsitePreview } from './components/dashboard/WebsitePreview';
import { ConfigurationSummary } from './components/dashboard/ConfigurationSummary';
import { TimelinePanel } from './components/dashboard/TimelinePanel';
import { PricingPanel } from './components/dashboard/PricingPanel';
import { StatsGrid } from './components/dashboard/StatsGrid';
import { ProposalDialog } from './components/dashboard/ProposalDialog';

const TIER_MESSAGE_KEYS = {
  starter: 'pricing.tierStarter',
  pro: 'pricing.tierPro',
  enterprise: 'pricing.tierEnterprise',
} as const;

function formatGeneratedAt(locale: 'zh-CN' | 'en'): string {
  try {
    return new Intl.DateTimeFormat(locale === 'zh-CN' ? 'zh-CN' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());
  } catch {
    return new Date().toISOString();
  }
}

export default function App() {
  const { locale, t } = useI18n();
  const [initialConfig] = useState<DashboardConfig>(() => loadInitialConfig());
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>(initialConfig.industry);
  const [selectedTemplate, setSelectedTemplate] = useState(initialConfig.templateId);
  const [selectedColor, setSelectedColor] = useState<ColorTheme>(initialConfig.color);
  const [selectedPages, setSelectedPages] = useState<Page[]>(initialConfig.pages);
  const [selectedFeatures, setSelectedFeatures] = useState<Feature[]>(initialConfig.features);
  const [customColor, setCustomColor] = useState(initialConfig.customColor);
  const [currency, setCurrency] = useState<Currency>(initialConfig.currency);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [proposalOpen, setProposalOpen] = useState(false);
  const [proposalIntent, setProposalIntent] = useState<ProposalIntent>('preview');
  const [projectStarted, setProjectStarted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const config: DashboardConfig = {
    version: 1,
    industry: selectedIndustry,
    templateId: selectedTemplate,
    color: selectedColor,
    customColor,
    pages: selectedPages,
    features: selectedFeatures,
    currency,
  };

  useEffect(() => {
    writeStoredConfig(config);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndustry, selectedTemplate, selectedColor, customColor, selectedPages, selectedFeatures, currency]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const togglePage = (page: Page) =>
    setSelectedPages((prev) => (prev.includes(page) ? prev.filter((item) => item !== page) : [...prev, page]));

  const toggleFeature = (feature: Feature) =>
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((item) => item !== feature) : [...prev, feature],
    );

  const resetConfig = () => {
    clearStoredConfig();
    setSelectedIndustry(DEFAULT_CONFIG.industry);
    setSelectedTemplate(DEFAULT_CONFIG.templateId);
    setSelectedColor(DEFAULT_CONFIG.color);
    setSelectedPages([...DEFAULT_CONFIG.pages]);
    setSelectedFeatures([...DEFAULT_CONFIG.features]);
    setCustomColor(DEFAULT_CONFIG.customColor);
    setCurrency(DEFAULT_CONFIG.currency);
    setProjectStarted(false);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const quote = calculateQuote({
    pagesCount: selectedPages.length,
    features: selectedFeatures,
  });
  const activeThemeBase = colorThemes.find((item) => item.id === selectedColor) ?? colorThemes[0];
  const activeThemePrimary = selectedColor === 'Custom' ? customColor : activeThemeBase.primary;
  const selectedIndustryLabel = t(INDUSTRY_MESSAGE_KEYS[selectedIndustry]);
  const selectedTemplateName =
    templates.find((item) => item.id === selectedTemplate)?.name ?? templates[0].name;

  const proposal = buildProposal(
    {
      industryLabel: selectedIndustryLabel,
      templateName: selectedTemplateName,
      themeLabel: t(COLOR_THEME_MESSAGE_KEYS[selectedColor]),
      pageLabels: selectedPages.map((page) => t(PAGE_MESSAGE_KEYS[page])),
      featureItems: selectedFeatures.map((feature) => ({
        label: t(FEATURE_MESSAGE_KEYS[feature]),
        priceLabel: formatCurrency(FEATURE_PRICING[feature].price, currency),
      })),
    },
    {
      basePriceLabel: formatCurrency(quote.basePrice + quote.pagePrice, currency),
      totalPriceLabel: formatCurrency(quote.totalPrice, currency),
      depositLabel: formatCurrency(quote.depositPrice, currency),
      approxUsdLabel: t('pricing.approxUsd', { amount: quote.approxUsd }),
      tierLabel: t(TIER_MESSAGE_KEYS[getTier(quote.totalPrice)]),
      totalDaysLabel: t('timeline.days', { days: quote.totalDays }),
      timelineItems: quote.timeline.map((phase) => ({
        label: t(PHASE_MESSAGE_KEYS[phase.id]),
        daysLabel: t('timeline.days', { days: phase.days }),
      })),
    },
    {
      documentTitle: t('proposal.documentTitle'),
      generatedAt: t('proposal.generatedAt'),
      industry: t('proposal.industry'),
      template: t('proposal.template'),
      theme: t('proposal.theme'),
      pages: t('proposal.pages'),
      features: t('proposal.features'),
      basePrice: t('proposal.basePrice'),
      total: t('proposal.total'),
      deposit: t('proposal.deposit'),
      tier: t('proposal.tier'),
      timeline: t('proposal.timeline'),
      estimatedDelivery: t('proposal.estimatedDelivery'),
      closing: t('proposal.closing'),
      emailSubject: t('proposal.emailSubject'),
    },
    formatGeneratedAt(locale),
  );

  const shareUrl =
    typeof window !== 'undefined'
      ? buildShareUrl(`${window.location.origin}${window.location.pathname}`, config)
      : '';

  const openProposal = (intent: ProposalIntent) => {
    setProposalIntent(intent);
    setProposalOpen(true);
  };

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: '#0D0F17', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[#6366F1] focus:text-white focus:text-xs focus:font-semibold"
      >
        {t('a11y.skipToMain')}
      </a>

      <Header sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden relative">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[60] bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currency={currency}
          onResetConfig={resetConfig}
          selectedIndustry={selectedIndustry}
          onSelectIndustry={setSelectedIndustry}
          selectedTemplate={selectedTemplate}
          onSelectTemplate={(templateId, industry) => {
            setSelectedTemplate(templateId);
            setSelectedIndustry(industry);
          }}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          customColor={customColor}
          onCustomColorChange={setCustomColor}
          selectedPages={selectedPages}
          onTogglePage={togglePage}
          selectedFeatures={selectedFeatures}
          onToggleFeature={toggleFeature}
        />

        {/* ── Main Content ── */}
        <main
          id="main-content"
          className="flex-1 flex flex-col overflow-hidden min-w-0"
          style={{ background: '#0D0F17' }}
        >
          <PreviewToolbar
            previewMode={previewMode}
            onPreviewModeChange={setPreviewMode}
            onOpenProposal={openProposal}
            onStartProject={() => setProjectStarted(true)}
            projectStarted={projectStarted}
          />

          <div
            aria-live="polite"
            className={projectStarted ? 'px-4 sm:px-5 py-2 text-[11px] text-[#A5B4FC] shrink-0' : 'sr-only'}
            style={projectStarted ? { background: 'rgba(99,102,241,0.12)', borderBottom: '1px solid rgba(99,102,241,0.25)' } : undefined}
          >
            {projectStarted ? t('proposal.projectStarted') : ''}
          </div>

          {/* Content grid */}
          <div className="flex-1 overflow-auto p-4 sm:p-5 gap-5 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px]">
            {/* Left: Preview */}
            <div className="flex flex-col gap-4 min-w-0">
              <div
                className="flex-1 rounded-xl overflow-hidden flex flex-col"
                style={{
                  background: '#13151F',
                  border: '1px solid rgba(255,255,255,0.08)',
                  minHeight: '400px',
                }}
              >
                {/* Browser bar */}
                <div
                  className="flex items-center gap-3 px-4 py-2.5 shrink-0"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: '#0F1117' }}
                >
                  <div className="flex gap-1.5" aria-hidden="true">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]/70" />
                    <div className="w-3 h-3 rounded-full bg-[#10B981]/70" />
                  </div>
                  <div
                    className="flex-1 min-w-0 flex items-center gap-2 px-3 py-1 rounded-md"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}
                  >
                    <Globe size={11} className="text-[#8A90B3] shrink-0" aria-hidden="true" />
                    <span className="sr-only">{t('preview.addressBar')}:</span>
                    <span className="text-[11px] text-[#8A90B3] font-mono truncate">
                      {INDUSTRY_SLUGS[selectedIndustry]}.{t('preview.domainSuffix')}
                    </span>
                  </div>
                  <Star size={12} className="text-[#8A90B3]" aria-hidden="true" />
                </div>

                {/* Preview frame */}
                <div
                  className="flex-1 flex items-start justify-center overflow-auto"
                  style={{ background: '#0D0F17', padding: previewMode === 'mobile' ? '24px' : '0' }}
                >
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={
                      previewMode === 'mobile'
                        ? {
                            width: '375px',
                            maxWidth: '100%',
                            height: '667px',
                            borderRadius: '24px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                          }
                        : {
                            width: '100%',
                            height: '100%',
                            borderRadius: '0',
                          }
                    }
                  >
                    <WebsitePreview
                      industry={selectedIndustry}
                      colorTheme={selectedColor}
                      customColor={customColor}
                      pages={selectedPages}
                      mode={previewMode}
                    />
                  </div>
                </div>
              </div>

              <ConfigurationSummary
                selectedIndustry={selectedIndustry}
                selectedPages={selectedPages}
                selectedFeatures={selectedFeatures}
                activeThemePrimary={activeThemePrimary}
              />
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4 min-w-0">
              <TimelinePanel quote={quote} />
              <PricingPanel
                quote={quote}
                selectedPagesCount={selectedPages.length}
                selectedFeatures={selectedFeatures}
                currency={currency}
                onCurrencyChange={setCurrency}
                projectStarted={projectStarted}
                onSendToClient={() => openProposal('email')}
                onStartProject={() => setProjectStarted(true)}
              />
              <StatsGrid />
            </div>
          </div>
        </main>
      </div>

      <ProposalDialog
        open={proposalOpen}
        intent={proposalIntent}
        proposal={proposal}
        shareUrl={shareUrl}
        onClose={() => setProposalOpen(false)}
      />
    </div>
  );
}
