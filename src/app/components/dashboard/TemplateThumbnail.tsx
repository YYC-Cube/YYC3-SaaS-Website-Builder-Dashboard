/**
 * file: TemplateThumbnail.tsx
 * description: 模板缩略图卡片 — 展示模板名、行业本地化名称与选中态
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [component],[template],[sidebar]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 使用 CSS 绘制迷你站点预览，选中态通过 boxShadow 呈现描边与勾选标记。
 *
 * dependencies: react, lucide-react, ../../data/catalog
 * exports: TemplateThumbnail
 * notes: 缩略图为装饰性预览，外层负责按钮语义与 aria 标签。
 */

import { Check } from 'lucide-react';
import type { templates } from '../../data/catalog';

export interface TemplateThumbnailProps {
  t: (typeof templates)[number];
  selected: boolean;
  industryLabel: string;
}

export function TemplateThumbnail({ t: template, selected, industryLabel }: TemplateThumbnailProps) {
  return (
    <div
      className={`relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 group ${
        selected ? 'ring-2 ring-offset-2 ring-offset-[#0A0C13]' : 'ring-1 ring-white/10 hover:ring-white/20'
      }`}
      style={selected ? { boxShadow: `0 0 0 2px ${template.accent}` } : undefined}
    >
      {selected && (
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: template.accent }}
        />
      )}
      {/* Mini website mockup */}
      <div className="aspect-[4/3] flex flex-col bg-white/5 p-1 gap-[2px]">
        {/* Nav bar */}
        <div
          className="h-[6px] rounded-sm w-full"
          style={{ background: template.accent, opacity: 0.9 }}
        />
        {/* Hero */}
        <div
          className="flex-1 rounded-sm"
          style={{ background: `linear-gradient(135deg, ${template.preview[0]}22, ${template.preview[1]}44)` }}
        />
        {/* Cards row */}
        <div className="flex gap-[2px] h-[8px]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{ background: template.preview[i % 3] + '44' }}
            />
          ))}
        </div>
      </div>
      {selected && (
        <div
          className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: template.accent }}
        >
          <Check size={9} color="white" aria-hidden="true" />
        </div>
      )}
      <div className="px-2 py-1.5 bg-white/5">
        <p className="text-[10px] font-semibold text-[#C5C8D8]">{template.name}</p>
        <p className="text-[9px] text-[#6B7094]">{industryLabel}</p>
      </div>
    </div>
  );
}
