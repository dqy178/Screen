/**
 * 统一数据源切换机制。
 * - VITE_DATA_SOURCE=mock：使用 MSW 拦截的本地 mock（开发/教学默认）
 * - VITE_DATA_SOURCE=api ：走真实 Axios 接口（生产切换）
 */
export type DataSourceMode = 'mock' | 'api'

const mode: DataSourceMode = (import.meta.env.VITE_DATA_SOURCE as DataSourceMode) || 'mock'

export const dataSource = {
  mode,
  isMock: mode === 'mock',
  isApi: mode === 'api',
  get label(): string {
    return mode === 'mock' ? 'Mock 数据' : '真实接口'
  },
}
