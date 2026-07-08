import { expect, test } from '@playwright/test'

test.describe('如意数据大屏 首页', () => {
  test.beforeEach(async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(err.message))
    ;(page as any).__errors = errors
    await page.goto('/')
  })

  test('页面标题正确且非空白', async ({ page }) => {
    await expect(page).toHaveTitle(/如意数据大屏|RuyiBigScreen/)
    const bodyText = await page.textContent('body')
    expect((bodyText ?? '').length).toBeGreaterThan(20)
  })

  test('至少一个核心指标卡片存在', async ({ page }) => {
    await expect(page.getByTestId('metric-card').first()).toBeVisible({ timeout: 15000 })
    const count = await page.getByTestId('metric-card').count()
    expect(count).toBeGreaterThanOrEqual(4)
  })

  test('至少一个图表容器存在并渲染', async ({ page }) => {
    await expect(page.locator('[data-chart]').first()).toBeVisible({ timeout: 15000 })
    const count = await page.locator('[data-chart]').count()
    expect(count).toBeGreaterThanOrEqual(1)
  })

  test('地图/态势总览与折线图均渲染', async ({ page }) => {
    await expect(page.getByTestId('map-overview-chart')).toBeVisible({ timeout: 15000 })
    await expect(page.getByTestId('line-trend-chart')).toBeVisible({ timeout: 15000 })
  })

  test('无明显严重控制台错误', async ({ page }) => {
    await page.waitForTimeout(2500)
    const errors = (page as any).__errors as string[]
    // MSW 友好提示不属于严重错误，过滤掉
    const severe = errors.filter((e) => !/\[MSW\]|Mock Service Worker|devtools/i.test(e))
    expect(severe, `控制台错误: ${severe.join(' | ')}`).toHaveLength(0)
  })
})
