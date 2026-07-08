import { afterEach, beforeAll, vi } from 'vitest'

// 全局测试 setup：mock 模式下，dashboardService 通过 axios 请求 /api，
// 由 src/mocks/server.ts 在测试文件中启动的 MSW node server 拦截。
beforeAll(() => {
  // 保证测试运行在 mock 数据源下
  vi.stubEnv('VITE_DATA_SOURCE', 'mock')
})

afterEach(() => {
  vi.unstubAllEnvs()
})
