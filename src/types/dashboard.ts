export interface SummaryMetric {
  key: string
  label: string
  value: number
  unit: string
  trend: number
  color: string
}

export interface TrendPoint {
  time: string
  visits: number
  orders: number
}

export interface CategoryItem {
  name: string
  value: number
  color: string
}

export interface RankingItem {
  city: string
  value: number
}

export interface RadarIndicator {
  name: string
  max: number
}

export interface RadarSeriesItem {
  name: string
  value: number[]
}

export interface RadarAbility {
  indicators: RadarIndicator[]
  series: RadarSeriesItem[]
}

export interface ActivityItem {
  id: string
  time: string
  level: 'info' | 'warning' | 'error'
  message: string
}

export interface MapPoint {
  name: string
  value: number
}

export interface DashboardData {
  summary: SummaryMetric[]
  trend: TrendPoint[]
  categories: CategoryItem[]
  ranking: RankingItem[]
  radar: RadarAbility
  activities: ActivityItem[]
  map: MapPoint[]
}

export interface ApiResponse<T> {
  code: number
  message: string
  data: T
  timestamp: number
}
