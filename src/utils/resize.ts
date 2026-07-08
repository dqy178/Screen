export type ResizeTarget = HTMLElement | (() => HTMLElement | null)

export interface ResizeHandle {
  disconnect: () => void
}

/**
 * 监听元素尺寸变化，自动调用回调。
 * 优先使用 ResizeObserver，降级到 window resize。
 */
export function observeResize(target: ResizeTarget, callback: () => void): ResizeHandle {
  const getEl = (): HTMLElement | null => (typeof target === 'function' ? target() : target)

  const run = () => {
    const el = getEl()
    if (el) callback()
  }

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => run())
    const el = getEl()
    if (el) observer.observe(el)
    return {
      disconnect: () => observer.disconnect(),
    }
  }

  const onResize = () => run()
  window.addEventListener('resize', onResize)
  return {
    disconnect: () => window.removeEventListener('resize', onResize),
  }
}
