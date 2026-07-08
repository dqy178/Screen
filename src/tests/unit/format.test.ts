import { describe, expect, it } from 'vitest'
import { formatCompact, formatNumber, formatPercent, formatTime, formatTrend } from '@/utils/format'

describe('format utils', () => {
  it('formatNumber 添加千分位', () => {
    expect(formatNumber(184260)).toBe('184,260')
  })

  it('formatCompact 万/亿 单位', () => {
    expect(formatCompact(184260)).toBe('18.43万')
    expect(formatCompact(120000000)).toBe('1.20亿')
    expect(formatCompact(999)).toBe('999')
  })

  it('formatPercent 带百分号', () => {
    expect(formatPercent(98.6)).toBe('98.6%')
    expect(formatPercent(12.345, 2)).toBe('12.35%')
  })

  it('formatTrend 正负号', () => {
    expect(formatTrend(12.4)).toBe('+12.4%')
    expect(formatTrend(-3.2)).toBe('-3.2%')
  })

  it('formatTime 返回字符串', () => {
    const s = formatTime(new Date('2026-07-08T14:30:00'))
    expect(s).toContain('2026-07-08')
    expect(s).toContain('14:30:00')
  })

  it('非数值返回 0', () => {
    expect(formatNumber(NaN)).toBe('0')
    expect(formatCompact(Infinity)).toBe('0')
  })
})
