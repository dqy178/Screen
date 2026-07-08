const { chromium } = require('playwright')

;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  const errors = []
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  p.on('pageerror', (e) => errors.push('PAGEERR:' + e.message))
  await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
  await p.getByText('如意数据大屏').first().waitFor({ timeout: 15000 })
  await p.getByTestId('metric-card').first().waitFor({ timeout: 15000 })
  await p.locator('[data-testid="map-overview-chart"]').waitFor({ timeout: 15000 })
  await p.waitForTimeout(2500)
  await p.screenshot({ path: 'docs/screenshots/dashboard-1920x1080.png', fullPage: false })
  const severe = errors.filter((e) => !/MSW|devtools/i.test(e))
  console.log('screenshot saved; severe errors:', severe.length)
  if (severe.length) {
    console.log(severe.join('\n'))
    process.exit(1)
  }
  await b.close()
})()
