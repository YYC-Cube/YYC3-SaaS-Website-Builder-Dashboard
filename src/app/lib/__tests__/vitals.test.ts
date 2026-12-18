// @vitest-environment jsdom
/**
 * file: vitals.test.ts
 * description: RUM 采集模块测试 — 端点解析、上报通道与静默降级
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [test],[rum],[web-vitals]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 验证 initWebVitals 的端点开关、动态加载、sendBeacon 与 fetch 回退。
 *
 * dependencies: vitest, web-vitals, ../vitals
 * exports: 无
 * notes: 通过 mock web-vitals 模块注入指标回调，不依赖真实性能事件。
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const callbacks: Record<string, (metric: unknown) => void> = {};

vi.mock('web-vitals', () => ({
  onLCP: vi.fn((cb) => void (callbacks.LCP = cb)),
  onINP: vi.fn((cb) => void (callbacks.INP = cb)),
  onCLS: vi.fn((cb) => void (callbacks.CLS = cb)),
  onFCP: vi.fn((cb) => void (callbacks.FCP = cb)),
  onTTFB: vi.fn((cb) => void (callbacks.TTFB = cb)),
}));

const sendBeacon = vi.fn<(url: string, body: string) => boolean>();
const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();

import { initWebVitals } from '../vitals';

const ENDPOINT = 'https://rum.example.test/collect';

async function importFresh() {
  vi.resetModules();
  const mod = await import('../vitals');
  return mod.initWebVitals;
}

const setProd = (value: boolean) => {
  // vitest stubEnv 对 PROD/DEV/SSR 接受 boolean 类型
  vi.stubEnv('PROD', value);
};

beforeEach(() => {
  Object.keys(callbacks).forEach((key) => delete callbacks[key]);
  sendBeacon.mockReset();
  fetchMock.mockReset();
  delete window.__YYC3_VITALS_ENDPOINT__;
  Object.defineProperty(navigator, 'sendBeacon', {
    value: sendBeacon,
    configurable: true,
  });
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('initWebVitals', () => {
  it('skips loading web-vitals when no endpoint is configured', async () => {
    setProd(true);
    const init = await importFresh();
    await init();
    expect(callbacks.LCP).toBeUndefined();
  });

  it('registers metric handlers and reports via sendBeacon', async () => {
    setProd(true);
    window.__YYC3_VITALS_ENDPOINT__ = ENDPOINT;
    const init = await importFresh();
    await init();

    expect(callbacks.LCP).toBeDefined();
    expect(callbacks.INP).toBeDefined();
    expect(callbacks.CLS).toBeDefined();

    sendBeacon.mockReturnValue(true);
    callbacks.LCP({ name: 'LCP', value: 1234.56, rating: 'good' });
    expect(sendBeacon).toHaveBeenCalledWith(
      ENDPOINT,
      JSON.stringify({ name: 'LCP', value: 1234.56, rating: 'good', path: '/' }),
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('falls back to fetch keepalive when sendBeacon returns false', async () => {
    setProd(true);
    window.__YYC3_VITALS_ENDPOINT__ = ENDPOINT;
    const init = await importFresh();
    await init();

    sendBeacon.mockReturnValue(false);
    fetchMock.mockResolvedValue({ ok: true } as Response);
    callbacks.INP({ name: 'INP', value: 96.4, rating: 'good' });

    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        ENDPOINT,
        expect.objectContaining({ method: 'POST', keepalive: true }),
      );
    });
    expect(sendBeacon).toHaveBeenCalled();
  });

  it('swallows fetch failures without throwing', async () => {
    setProd(true);
    window.__YYC3_VITALS_ENDPOINT__ = ENDPOINT;
    const init = await importFresh();
    await init();

    sendBeacon.mockReturnValue(false);
    fetchMock.mockRejectedValue(new Error('network down'));
    await expect(
      Promise.resolve(callbacks.CLS({ name: 'CLS', value: 0.02, rating: 'good' })),
    ).resolves.not.toThrow();
    await initWebVitals(); // 幂等重入不报错
  });

  it('keeps JSON body minimal (metric + path only)', async () => {
    setProd(true);
    window.__YYC3_VITALS_ENDPOINT__ = ENDPOINT;
    const init = await importFresh();
    await init();

    sendBeacon.mockReturnValue(true);
    callbacks.TTFB({ name: 'TTFB', value: 210, rating: 'needs-improvement' });
    const body = JSON.parse(sendBeacon.mock.calls[0][1]);
    expect(Object.keys(body).sort()).toEqual(['name', 'path', 'rating', 'value']);
    expect(body.path).toBe('/');
  });
});
