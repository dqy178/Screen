import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import '@/assets/styles/global.css'
import { logger } from '@/logs/logger'
import { dataSource } from '@/services/dataSource'
import { startMockWorker } from '@/mocks/browser'

async function bootstrap() {
  if (dataSource.isMock) {
    try {
      await startMockWorker()
      logger.info('[bootstrap] MSW mock worker started')
    } catch (e) {
      logger.error('[bootstrap] failed to start MSW', e)
    }
  }

  const app = createApp(App)
  app.use(createPinia())
  app.mount('#app')
  logger.info('[bootstrap] app mounted', `dataSource=${dataSource.mode}`)
}

bootstrap()
