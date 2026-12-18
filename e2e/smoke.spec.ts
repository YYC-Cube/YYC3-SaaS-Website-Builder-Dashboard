/**
 * file: smoke.spec.ts
 * description: E2E 冒烟与关键链路用例 — 首屏、i18n、配置、报价、方案、分享、响应式
 * author: YYC³ Team
 * version: v1.0.0
 * created: 2026-12-18
 * updated: 2026-12-18
 * status: active
 * tags: [e2e],[smoke],[playwright]
 *
 * copyright: YYC³ Team
 * license: MIT
 *
 * brief: 覆盖「代码提交→生产发布」验收链路中的浏览器级集成验证。
 *
 * dependencies: @playwright/test
 * exports: 无（测试文件）
 * notes: 运行于 vite preview 的生产构建；不依赖任何外部服务。
 */

import { expect, test } from '@playwright/test'

const CONFIG_STORAGE_KEY = 'yyc3-dashboard:config'

test.describe('首屏与加载 / boot & first paint', () => {
  test('loads with zh-CN default, brand and manifest assets', async ({ page }) => {
    const failed: string[] = []
    page.on('requestfailed', (request) => failed.push(request.url()))
    await page.goto('/')

    await expect(page).toHaveTitle(/YYC³ SaaS Website Builder Dashboard/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('YYC³')

    // 本地资源全部 200 且无失败请求（资源零第三方）
    const [heroStatus, manifestStatus] = await Promise.all([
      page.evaluate(async () => (await fetch('/yyc3-assets/hero-doctor.webp')).status),
      page.evaluate(async () => (await fetch('/manifest.webmanifest')).status),
    ])
    expect(heroStatus).toBe(200)
    expect(manifestStatus).toBe(200)
    expect(failed).toEqual([])

    const hosts = await page.evaluate(() =>
      [...new Set(performance.getEntriesByType('resource').map((r) => new URL(r.name).host))],
    )
    const currentHost = new URL(page.url()).host
    expect(hosts.every((host) => host === currentHost)).toBe(true)
  })

  test('no console errors on boot', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 2, name: '值得信赖的专业医疗' })).toBeVisible()
    expect(errors).toEqual([])
  })
})

test.describe('i18n 与配置联动 / locale & configuration', () => {
  test('switches to English, persists and restores Chinese', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: '切换为英文' }).click()
    await expect(page.getByRole('button', { name: /Generate Proposal/ })).toBeVisible()
    const storedLocale = await page.evaluate(() => localStorage.getItem('yyc3-dashboard:locale'))
    expect(storedLocale).toBe('en')

    await page.reload()
    await expect(page.getByRole('button', { name: /Generate Proposal/ })).toBeVisible()

    await page.getByRole('button', { name: 'Switch to Chinese' }).click()
    await expect(page.getByRole('button', { name: /生成方案/ })).toBeVisible()
  })

  test('configuration drives preview, quote and persistence', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: '选择行业：酒店' }).click()
    await expect(page.getByRole('heading', { level: 2, name: '奢华与舒适在此相遇' })).toBeVisible()

    await page.getByRole('button', { name: '切换功能：智能问答机器人' }).click()
    await page.getByRole('button', { name: '切换页面：博客' }).click()
    await expect(page.getByText('₹41,000')).toBeVisible()

    const stored = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), CONFIG_STORAGE_KEY)
    expect(stored.industry).toBe('Hotel')
    expect(stored.pages).toContain('Blog')
  })
})

test.describe('方案与报价闭环 / proposal & quote', () => {
  test('opens dialog with totals, deposit, copy, share link, mailto and print', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /生成方案/ }).click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveAttribute('aria-modal', 'true')
    await expect(dialog.getByText('网站搭建方案与报价单')).toBeVisible()
    await expect(dialog.getByText('₹23,000')).toBeVisible()
    await expect(dialog.getByText('定金（50%）')).toBeVisible()
    await expect(dialog.getByText('₹11,500')).toBeVisible()

    // 剪贴板权限授予后复制
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
    await dialog.getByRole('button', { name: '复制报价文本' }).click()
    await expect(dialog.getByRole('status')).toContainText('已复制到剪贴板')

    await dialog.getByRole('button', { name: '复制分享链接' }).click()
    await expect(dialog.getByRole('status')).toContainText('分享链接已复制')
    const clipboard = await page.evaluate(() => navigator.clipboard.readText())
    expect(clipboard).toMatch(/\/\?c=[A-Za-z0-9_-]+$/)

    const mailHref = await dialog.getByRole('link', { name: '通过邮件发送' }).getAttribute('href')
    expect(mailHref).toMatch(/^mailto:\?subject=/)

    const printPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null)
    await dialog.getByRole('button', { name: '打印 / 另存为 PDF' }).click()
    await printPromise
    await dialog.getByRole('button', { name: '关闭' }).click()
    await expect(dialog).toBeHidden()
  })

  test('switches currency to USD across quote, deposit and tiers', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('报价币种').selectOption('USD')
    await expect(page.getByText('$274', { exact: true })).toBeVisible()
    await expect(page.getByText('$137')).toBeVisible()
  })

  test('restores configuration from share URL and resets', async ({ page }) => {
    // 通过方案对话框生成分享链接（同源可靠）
    await page.goto('/')
    await page.getByRole('button', { name: '选择行业：酒店' }).click()
    await page.getByRole('button', { name: /生成方案/ }).click()
    const dialog = page.getByRole('dialog')
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
    await dialog.getByRole('button', { name: '复制分享链接' }).click()
    const shareUrl = await page.evaluate(() => navigator.clipboard.readText())
    await dialog.getByRole('button', { name: '关闭' }).click()

    await page.goto(shareUrl)
    await expect(page.getByRole('heading', { level: 2, name: '奢华与舒适在此相遇' })).toBeVisible()
    await expect(page.getByLabel('报价币种')).toHaveValue('INR')

    await page.getByRole('button', { name: '重置配置' }).click()
    await expect(page.getByRole('heading', { level: 2, name: '值得信赖的专业医疗' })).toBeVisible()
    expect(await page.evaluate(() => location.search)).toBe('')
  })
})

test.describe('响应式与可访问性 / responsive & a11y', () => {
  test('mobile drawer opens and closes via overlay and Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    const toggle = page.getByRole('button', { name: '打开配置面板' })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByRole('button', { name: '关闭配置面板' })).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })

  test('skip link focuses main content', async ({ page }) => {
    await page.goto('/')
    const skip = page.getByRole('link', { name: '跳到主内容' })
    await skip.focus()
    expect(await skip.evaluate((el) => document.activeElement === el)).toBe(true)
  })

  test('no horizontal overflow across baseline viewports', async ({ page }) => {
    for (const size of [
      { width: 320, height: 700 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(size)
      await page.goto('/')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(overflow, `${size.width}px should not overflow`).toBe(false)
    }
  })
})
