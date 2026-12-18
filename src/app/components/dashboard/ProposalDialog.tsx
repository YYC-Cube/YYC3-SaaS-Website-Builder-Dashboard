/**
 * file: ProposalDialog.tsx
 * description: 方案与报价单对话框 — 打印/PDF、复制文本、分享链接与邮件发送
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[proposal],[dialog],[a11y]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 展示结构化方案文档，支持打印另存 PDF、复制纯文本、复制分享链接与 mailto 发送。
 *
 * details:
 * - intent === 'print' 时在打开后自动调用 window.print()
 * - 支持 Escape 关闭、遮罩点击关闭、打开时聚焦关闭按钮、Tab 焦点陷阱与关闭后焦点归还
 * - 复制/分享状态通过 aria-live 通报，打印区域 id 为 proposal-print-area
 *
 * dependencies: react, lucide-react, ../../context/I18nContext, ../../data/catalog, ../../lib/proposal
 * exports: ProposalDialog, ProposalDialogProps
 * notes: 不发起任何网络请求；邮件通过系统默认邮件客户端打开。
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { X, Printer, Copy, Mail, Link2 } from 'lucide-react';
import { useI18n } from '../../context/I18nContext';
import type { ProposalIntent } from '../../data/catalog';
import type { ProposalDocument } from '../../lib/proposal';

export interface ProposalDialogProps {
  open: boolean;
  intent: ProposalIntent;
  proposal: ProposalDocument | null;
  shareUrl?: string;
  onClose: () => void;
}

type CopyStatus = 'idle' | 'copied' | 'linkCopied' | 'failed' | 'linkFailed';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProposalDialog({ open, intent, proposal, shareUrl, onClose }: ProposalDialogProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (!open) return;
    setCopyStatus('idle');
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ].filter((element) => element.offsetParent !== null || element === document.activeElement);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || intent !== 'print') return;
    const printTimer = window.setTimeout(() => window.print(), 150);
    return () => window.clearTimeout(printTimer);
  }, [open, intent]);

  const handleCopy = useCallback(async () => {
    if (!proposal) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(proposal.plainText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }, [proposal]);

  const handleCopyLink = useCallback(async () => {
    if (!shareUrl) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus('linkCopied');
    } catch {
      setCopyStatus('linkFailed');
    }
  }, [shareUrl]);

  if (!open || !proposal) return null;

  const statusMessage =
    copyStatus === 'copied'
      ? t('proposal.copied')
      : copyStatus === 'linkCopied'
        ? t('proposal.linkCopied')
        : copyStatus === 'failed'
          ? t('proposal.copyFailed')
          : copyStatus === 'linkFailed'
            ? t('proposal.linkCopyFailed')
            : '';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'rgba(5,7,12,0.78)' }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="proposal-dialog-title"
        className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#13151F', border: '1px solid rgba(255,255,255,0.12)' }}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div>
            <h2 id="proposal-dialog-title" className="text-sm font-bold text-white">
              {t('proposal.dialogTitle')}
            </h2>
            <p className="text-[11px] text-[#9DA3C0] mt-1">{t('proposal.dialogDescription')}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t('proposal.close')}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors shrink-0"
          >
            <X size={16} className="text-[#C5C8D8]" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          <article
            id="proposal-print-area"
            className="rounded-xl bg-white text-slate-900 p-6 space-y-4"
          >
            <header>
              <h3 className="text-lg font-bold">{proposal.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{proposal.generatedAtLine}</p>
            </header>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {proposal.details.map((item) => (
                <div key={item.label} className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">{item.label}</dt>
                  <dd className="font-medium text-right">{item.value}</dd>
                </div>
              ))}
            </dl>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">
                {t('proposal.features')}
              </h4>
              {proposal.features.length > 0 ? (
                <ul className="text-xs space-y-1">
                  {proposal.features.map((item) => (
                    <li key={item.label} className="flex justify-between gap-3">
                      <span>{item.label}</span>
                      <span className="font-mono">{item.value}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-400">—</p>
              )}
            </section>

            <section className="rounded-lg bg-slate-50 p-3 text-xs space-y-1.5">
              {proposal.pricing.map((item) => (
                <div key={item.label} className="flex justify-between gap-3">
                  <span className="text-slate-500">{item.label}</span>
                  <span className="font-semibold">{item.value}</span>
                </div>
              ))}
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">
                {t('proposal.timeline')}
              </h4>
              <ul className="text-xs space-y-1">
                {proposal.timeline.map((item) => (
                  <li key={item.label} className="flex justify-between gap-3">
                    <span>{item.label}</span>
                    <span className="font-mono">{item.value}</span>
                  </li>
                ))}
              </ul>
            </section>

            <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-3">{proposal.closing}</p>
          </article>
          <p className="text-[11px] text-[#9DA3C0] mt-3">{t('proposal.printHint')}</p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 px-5 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all hover:bg-white/10"
            style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <Copy size={13} aria-hidden="true" />
            {t('proposal.copyAction')}
          </button>
          {shareUrl && (
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all hover:bg-white/10"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#C5C8D8', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Link2 size={13} aria-hidden="true" />
              {t('proposal.copyLinkAction')}
            </button>
          )}
          <span role="status" aria-live="polite" className="text-[11px] text-[#9DA3C0] min-w-[1px]">
            {statusMessage}
          </span>
          <a
            href={proposal.mailtoHref}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.3)' }}
          >
            <Mail size={13} aria-hidden="true" />
            {t('proposal.emailAction')}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
          >
            <Printer size={13} aria-hidden="true" />
            {t('proposal.printAction')}
          </button>
        </div>
      </div>
    </div>
  );
}
