export type LogLevel = 'info' | 'warn' | 'error' | 'debug'

export interface LoggerOptions {
  /** 是否输出到 console，默认开发环境为 true */
  consoleEnabled?: boolean
  /** 是否带时间戳，默认 true */
  timestamp?: boolean
  /** 应用名称前缀，默认 'RuyiBigScreen' */
  namespace?: string
  /** 自定义上报钩子，后续可接入 Sentry 等平台 */
  reporter?: (level: LogLevel, message: string, meta?: unknown) => void
}

/**
 * 统一日志系统。
 * 当前开发环境输出到 console；通过 reporter 钩子可平滑接入 Sentry 等日志平台。
 */
export class Logger {
  private consoleEnabled: boolean
  private timestampEnabled: boolean
  private namespace: string
  private reporter?: (level: LogLevel, message: string, meta?: unknown) => void

  constructor(options: LoggerOptions = {}) {
    this.consoleEnabled = options.consoleEnabled ?? import.meta.env?.DEV ?? true
    this.timestampEnabled = options.timestamp ?? true
    this.namespace = options.namespace ?? 'RuyiBigScreen'
    this.reporter = options.reporter
  }

  private prefix(level: LogLevel): string {
    const ts = this.timestampEnabled ? `[${new Date().toISOString()}]` : ''
    return `${ts} [${this.namespace}] [${level.toUpperCase()}]`
  }

  info(message: string, meta?: unknown): void {
    if (this.consoleEnabled) console.info(this.prefix('info'), message, meta ?? '')
    this.reporter?.('info', message, meta)
  }

  warn(message: string, meta?: unknown): void {
    if (this.consoleEnabled) console.warn(this.prefix('warn'), message, meta ?? '')
    this.reporter?.('warn', message, meta)
  }

  error(message: string, meta?: unknown): void {
    if (this.consoleEnabled) console.error(this.prefix('error'), message, meta ?? '')
    this.reporter?.('error', message, meta)
  }

  debug(message: string, meta?: unknown): void {
    if (this.consoleEnabled) console.debug(this.prefix('debug'), message, meta ?? '')
    this.reporter?.('debug', message, meta)
  }
}

export const logger = new Logger({
  // 预留：后续可传入 reporter 接入 Sentry 等日志平台
  // reporter: (level, message, meta) => { ... }
})
