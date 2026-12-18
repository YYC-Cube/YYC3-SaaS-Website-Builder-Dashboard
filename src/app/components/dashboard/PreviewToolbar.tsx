/**
 * file: PreviewToolbar.tsx
 * description: 预览工具栏 — 设备模式切换、实时状态与方案/报价/启动操作
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[toolbar],[actions]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 渲染桌面/移动预览切换与生成方案、下载 PDF、发送报价、启动项目按钮。
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../data/catalog
 * exports: PreviewToolbar, PreviewToolbarProps
 * notes: 导出与发送动作通过 onOpenProposal 交给上层打开提案对话框。
 */

import { Monitor, Smartphone, FileText, Download, Send, Rocket } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import type { PreviewMode, ProposalIntent } from '../../data/catalog';

export interface PreviewToolbarProps {
  previewMode: PreviewMode;
  onPreviewModeChange: (mode: PreviewMode) => void;
  onOpenProposal: (intent: ProposalIntent) => void;
  onStartProject: () => void;
  projectStarted: boolean;
}

export function PreviewToolbar({
  previewMode,
  onPreviewModeChange,
  onOpenProposal,
  onStartProject,
  projectStarted,
}: PreviewToolbarProps) {
  const { t } = useI18n();

  return (
    <div
      className="flex items-center justify-between px-5 py-3 shrink-0 flex-wrap gap-2"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Preview mode toggle */}
      <div className="flex items-center gap-3">
        <div
          role="group"
          aria-label={t('preview.previewModeGroup')}
          className="flex items-center gap-0.5 p-1 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <button
            type="button"
            onClick={() => onPreviewModeChange('desktop')}
            aria-pressed={previewMode === 'desktop'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{
              background: previewMode === 'desktop' ? 'rgba(255,255,255,0.1)' : 'transparent',
              color: previewMode === 'desktop' ? '#E8EAF0' : '#6B7094',
            }}
          >
            <Monitor size={13} aria-hidden="true" />
            {t('preview.desktop')}
          </button>
          <button
            type="button"
            onClick={() => onPreviewModeChange('mobile')}
            aria-pressed={previewMode === 'mobile'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{
              background: previewMode === 'mobile' ? 'rgba(255,255,255,0.1)' : 'transparent',
              color: previewMode === 'mobile' ? '#E8EAF0' : '#6B7094',
            }}
          >
            <Smartphone size={13} aria-hidden="true" />
            {t('preview.mobile')}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" aria-hidden="true" />
          <span className="text-xs text-[#6B7094]">{t('preview.livePreview')}</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => onOpenProposal('preview')}
          aria-haspopup="dialog"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
          style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <FileText size={13} aria-hidden="true" />
          {t('preview.generateProposal')}
        </button>
        <button
          type="button"
          onClick={() => onOpenProposal('print')}
          aria-haspopup="dialog"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:bg-white/8"
          style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Download size={13} aria-hidden="true" />
          {t('preview.downloadPdf')}
        </button>
        <button
          type="button"
          onClick={() => onOpenProposal('email')}
          aria-haspopup="dialog"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
          style={{ background: 'rgba(99,102,241,0.15)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.3)' }}
        >
          <Send size={13} aria-hidden="true" />
          {t('preview.sendQuotation')}
        </button>
        <button
          type="button"
          onClick={onStartProject}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
        >
          <Rocket size={13} aria-hidden="true" />
          {projectStarted ? t('proposal.startedButton') : t('preview.startProject')}
        </button>
      </div>
    </div>
  );
}
