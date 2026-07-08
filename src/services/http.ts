import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import type { ApiResponse } from '@/types/dashboard'
import { logger } from '@/logs/logger'

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api'

export const http: AxiosInstance = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use(
  (config) => {
    logger.debug('[http] request', `${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    logger.error('[http] request error', error)
    return Promise.reject(error)
  }
)

http.interceptors.response.use(
  (response) => response,
  (error) => {
    logger.error('[http] response error', error?.message ?? error)
    return Promise.reject(error)
  }
)

/** 统一解包后端 ApiResponse 结构 */
export async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const res = await http.request<ApiResponse<T>>(config)
  const body = res.data
  if (body && typeof body === 'object' && 'code' in body) {
    if (body.code !== 0) {
      throw new Error(body.message || '请求失败')
    }
    return body.data
  }
  return body as unknown as T
}
