import { defineStore } from 'pinia'
import { ref } from 'vue'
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
import { dashboardService } from '@/services/dashboardService'
import { dataSource } from '@/services/dataSource'
import { logger } from '@/logs/logger'

export const useDashboardStore = defineStore('dashboard', () => {
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastUpdated = ref<number | null>(null)

  const summary = ref<SummaryMetric[]>([])
  const trend = ref<TrendPoint[]>([])
  const categories = ref<CategoryItem[]>([])
  const ranking = ref<RankingItem[]>([])
  const radar = ref<RadarAbility | null>(null)
  const activities = ref<ActivityItem[]>([])
  const map = ref<MapPoint[]>([])

  const sourceLabel = ref(dataSource.label)

  async function fetchAll(): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const data: DashboardData = await dashboardService.getDashboard()
      summary.value = data.summary
      trend.value = data.trend
      categories.value = data.categories
      ranking.value = data.ranking
      radar.value = data.radar
      activities.value = data.activities
      map.value = data.map
      lastUpdated.value = Date.now()
      logger.info('[store] fetchAll success')
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      error.value = msg
      logger.error('[store] fetchAll failed', msg)
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    lastUpdated,
    summary,
    trend,
    categories,
    ranking,
    radar,
    activities,
    map,
    sourceLabel,
    fetchAll,
  }
})
