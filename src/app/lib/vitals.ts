/**
 * file: vitals.ts
 * description: Core Web Vitals 真实用户监控（RUM）采集与上报
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [rum],[web-vitals],[observability]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 动态加载 web-vitals 采集 LCP/INP/CLS/TTFB/FCP，经 navigator.sendBeacon 上报。
 *
 * details:
 * - 动态 import：不进入主包（保持 JS 预算），仅在生产且配置了端点时加载
 * - sendBeacon 不可用时回退 fetch keepalive；静默失败不影响用户体验
 * - 默认不启用：需设置 window.__YYC3_VITALS_ENDPOINT__ 或 VITE_VITALS_ENDPOINT
 *
 * dependencies: web-vitals
 * exports: initWebVitals
 * notes: 隐私边界：仅采集指标数值与路径，不含任何用户标识或配置内容。
 */

type VitalsPayload = Record<string, number | string>;

declare global {
  interface Window {
    __YYC3_VITALS_ENDPOINT__?: string;
  }
}

interface VitalsMetric {
  name: string;
  value: number;
  rating?: string;
}

function resolveEndpoint(): string | null {
  if (typeof window === 'undefined') return null;
  return (
    window.__YYC3_VITALS_ENDPOINT__ ??
    (import.meta.env.VITE_VITALS_ENDPOINT as string | undefined) ??
    null
  );
}

function report(metric: VitalsMetric, endpoint: string): void {
  const payload: VitalsPayload = {
    name: metric.name,
    value: Math.round(metric.value * 100) / 100,
    rating: metric.rating ?? '',
    path: window.location.pathname,
  };
  try {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon?.(endpoint, body)) return;
    void fetch(endpoint, {
      method: 'POST',
      body,
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
    }).catch(() => undefined);
  } catch {
    // 上报失败静默降级
  }
}

/**
 * 初始化 RUM 采集。未配置端点时不加载任何额外代码。
 */
export async function initWebVitals(): Promise<void> {
  if (typeof window === 'undefined') return;
  const endpoint = resolveEndpoint();
  if (!endpoint || !import.meta.env.PROD) return;

  try {
    const { onCLS, onFCP, onINP, onLCP, onTTFB } = await import('web-vitals');
    const handle = (metric: VitalsMetric) => report(metric, endpoint);
    onLCP(handle);
    onINP(handle);
    onCLS(handle);
    onFCP(handle);
    onTTFB(handle);
  } catch {
    // 依赖加载失败静默降级
  }
}
