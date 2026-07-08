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

/** 生成最近 N 个时间点的访问/订单趋势 */
function buildTrend(points: number): TrendPoint[] {
  const result: TrendPoint[] = []
  const now = new Date()
  for (let i = points - 1; i >= 0; i--) {
    const t = new Date(now.getTime() - i * 60 * 60 * 1000)
    const hour = t.getHours().toString().padStart(2, '0') + ':00'
    const base = 1200 + Math.round(Math.sin((points - i) / 3) * 400)
    result.push({
      time: hour,
      visits: base + Math.round(Math.random() * 300),
      orders: Math.round(base * 0.32 + Math.random() * 120),
    })
  }
  return result
}

const summary: SummaryMetric[] = [
  { key: 'visits', label: '今日访问量', value: 184260, unit: '次', trend: 12.4, color: '#36e2ff' },
  { key: 'orders', label: '实时订单数', value: 5832, unit: '单', trend: 8.7, color: '#5b8cff' },
  { key: 'activeUsers', label: '活跃用户数', value: 42651, unit: '人', trend: 5.2, color: '#7d5bff' },
  { key: 'health', label: '系统健康度', value: 98.6, unit: '%', trend: 0.4, color: '#3ef0a8' },
]

const categories: CategoryItem[] = [
  { name: '电商零售', value: 38, color: '#36e2ff' },
  { name: '在线教育', value: 22, color: '#5b8cff' },
  { name: '本地生活', value: 18, color: '#7d5bff' },
  { name: '数字内容', value: 14, color: '#3ef0a8' },
  { name: '其他', value: 8, color: '#ffb454' },
]

const ranking: RankingItem[] = [
  { city: '北京', value: 42300 },
  { city: '上海', value: 39800 },
  { city: '广州', value: 32100 },
  { city: '深圳', value: 30800 },
  { city: '杭州', value: 25600 },
  { city: '成都', value: 21800 },
  { city: '武汉', value: 18700 },
  { city: '西安', value: 15400 },
]

const radar: RadarAbility = {
  indicators: [
    { name: '性能', max: 100 },
    { name: '稳定', max: 100 },
    { name: '安全', max: 100 },
    { name: '体验', max: 100 },
    { name: '扩展', max: 100 },
    { name: '成本', max: 100 },
  ],
  series: [
    { name: '本周', value: [92, 88, 95, 84, 79, 90] },
    { name: '上周', value: [85, 82, 88, 80, 72, 86] },
  ],
}

const activities: ActivityItem[] = [
  { id: 'a1', time: '14:32:10', level: 'info', message: '节点 svc-order-01 完成扩容，实例数 3 → 5' },
  { id: 'a2', time: '14:30:55', level: 'warning', message: '支付网关延迟升高至 320ms，已触发告警' },
  { id: 'a3', time: '14:28:41', level: 'info', message: '数据同步任务 batch-sync 执行成功' },
  { id: 'a4', time: '14:25:12', level: 'error', message: '节点 svc-search-02 心跳丢失，运维介入处理' },
  { id: 'a5', time: '14:22:03', level: 'info', message: '新版本 v2.3.1 灰度发布至 20% 流量' },
  { id: 'a6', time: '14:18:37', level: 'warning', message: '上海机房带宽使用率超过 85%' },
  { id: 'a7', time: '14:15:20', level: 'info', message: '缓存命中率回升至 96.4%' },
  { id: 'a8', time: '14:11:48', level: 'info', message: '风控策略 ruleset-v9 已生效' },
]

const map: MapPoint[] = [
  { name: '北京', value: 42300 },
  { name: '上海', value: 39800 },
  { name: '广州', value: 32100 },
  { name: '深圳', value: 30800 },
  { name: '杭州', value: 25600 },
  { name: '成都', value: 21800 },
  { name: '武汉', value: 18700 },
  { name: '西安', value: 15400 },
  { name: '南京', value: 13900 },
  { name: '重庆', value: 12600 },
]

export function createDashboardData(): DashboardData {
  return {
    summary,
    trend: buildTrend(12),
    categories,
    ranking,
    radar,
    activities,
    map,
  }
}

export const dashboardMockData: DashboardData = createDashboardData()
