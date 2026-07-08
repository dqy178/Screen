import type {
  ActivityItem,
  CategoryItem,
  DashboardData,
  MapPoint,
  RankingItem,
  RadarAbility,
  SummaryMetric,
  TrendPoint,
} from '@/types/dashboard'
import { request } from './http'
import { dataSource } from './dataSource'
import { logger } from '@/logs/logger'

/** 真实接口地址映射；切换到 api 模式时由 Axios 请求 */
const API_ENDPOINTS = {
  dashboard: '/dashboard',
  summary: '/dashboard/summary',
}

/**
 * dashboardService：页面组件只能经由本层获取数据。
 * mock 模式下利用 MSW 返回的接口数据，api 模式下走真实 Axios 请求，
 * 两者返回结构一致，切换无感。
 */
export const dashboardService = {
  async getDashboard(): Promise<DashboardData> {
    logger.info('[dashboardService] getDashboard', `mode=${dataSource.mode}`)
    if (dataSource.isApi) {
      return request<DashboardData>({ url: API_ENDPOINTS.dashboard, method: 'GET' })
    }
    // mock 模式：同样通过 /api 路径，由 MSW 拦截返回
    return request<DashboardData>({ url: API_ENDPOINTS.dashboard, method: 'GET' })
  },

  async getSummary(): Promise<SummaryMetric[]> {
    if (dataSource.isApi) {
      return request<SummaryMetric[]>({ url: API_ENDPOINTS.summary, method: 'GET' })
    }
    return request<SummaryMetric[]>({ url: API_ENDPOINTS.summary, method: 'GET' })
  },

  async getTrend(): Promise<TrendPoint[]> {
    const data = await this.getDashboard()
    return data.trend
  },

  async getCategories(): Promise<CategoryItem[]> {
    const data = await this.getDashboard()
    return data.categories
  },

  async getRanking(): Promise<RankingItem[]> {
    const data = await this.getDashboard()
    return data.ranking
  },

  async getRadar(): Promise<RadarAbility> {
    const data = await this.getDashboard()
    return data.radar
  },

  async getActivities(): Promise<ActivityItem[]> {
    const data = await this.getDashboard()
    return data.activities
  },

  async getMap(): Promise<MapPoint[]> {
    const data = await this.getDashboard()
    return data.map
  },
}
