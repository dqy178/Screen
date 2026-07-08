import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { server } from '@/mocks/server'
import { dashboardService } from '@/services/dashboardService'
import { dataSource } from '@/services/dataSource'
import { logger } from '@/logs/logger'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterAll(() => server.close())

describe('dashboardService (mock 模式)', () => {
  it('默认数据源为 mock', () => {
    expect(dataSource.isMock).toBe(true)
  })

  it('getDashboard 返回完整仪表盘数据', async () => {
    const data = await dashboardService.getDashboard()
    expect(data.summary.length).toBeGreaterThan(0)
    expect(data.trend.length).toBeGreaterThan(0)
    expect(data.categories.length).toBeGreaterThan(0)
    expect(data.ranking.length).toBeGreaterThan(0)
    expect(data.radar?.indicators.length).toBeGreaterThan(0)
    expect(data.activities.length).toBeGreaterThan(0)
    expect(data.map.length).toBeGreaterThan(0)
  })

  it('getSummary 返回核心指标', async () => {
    const summary = await dashboardService.getSummary()
    expect(summary.some((m) => m.key === 'visits')).toBe(true)
    logger.info('[test] getSummary ok', summary.length)
  })

  it('子查询接口复用 getDashboard', async () => {
    const ranking = await dashboardService.getRanking()
    expect(Array.isArray(ranking)).toBe(true)
  })
})
