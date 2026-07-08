import { http, HttpResponse } from 'msw'
import type { ApiResponse, DashboardData } from '@/types/dashboard'
import { createDashboardData } from './dashboardMock'

function ok<T>(data: T): ApiResponse<T> {
  return {
    code: 0,
    message: 'success',
    data,
    timestamp: Date.now(),
  }
}

const toMillis = (seconds: number, minutes: number, hours: number): number =>
  seconds * 1000 + minutes * 60 * 1000 + hours * 60 * 60 * 1000

export const handlers = [
  http.get('/api/dashboard', async () => {
    const data: DashboardData = createDashboardData()
    await new Promise((r) => setTimeout(r, 200))
    return HttpResponse.json(ok(data))
  }),

  http.get('/api/dashboard/summary', async () => {
    const data = createDashboardData().summary
    await new Promise((r) => setTimeout(r, 150))
    return HttpResponse.json(ok(data))
  }),
]

export { toMillis }
