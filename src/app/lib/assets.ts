/**
 * file: assets.ts
 * description: 公共资源路径工具 — 基于 Vite base 拼接 public 资源地址
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [util],[assets],[path]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 提供 publicAsset(path)，兼容 FIGMA_PUBLIC_URL 子路径部署。
 *
 * dependencies: 无
 * exports: publicAsset
 * notes: 仅用于 public/ 下的静态资源，禁止传入外部 URL。
 */

/** 基于 Vite base 安全拼接 public 资源路径（支持 FIGMA_PUBLIC_URL 子路径部署） */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}
