/**
 * file: main.tsx
 * description: 浏览器入口 — 挂载国际化 Provider 与主应用
 * author: YYC³ Team
 * version: v1.1.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [entry],[react],[i18n]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 将 App 包裹在 I18nProvider 中并挂载到 #root。
 *
 * dependencies: react, react-dom/client, ./app/App, ./app/context/I18nContext, ./styles/index.css
 * exports: 无（副作用入口）
 * notes: 默认语种为 zh-CN，由 I18nProvider 同步 <html lang>。
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import { I18nProvider } from './app/context/I18nContext'
import { initWebVitals } from './app/lib/vitals'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>,
)

// RUM：仅在配置端点时动态加载 web-vitals（不进入主包）
void initWebVitals()
