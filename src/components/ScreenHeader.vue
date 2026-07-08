<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { formatDate, formatTime } from '@/utils/format'
import { dataSource } from '@/services/dataSource'

const now = ref(new Date())
let timer: number | undefined

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
})

defineProps<{
  title?: string
}>()
</script>

<template>
  <header class="screen-header">
    <div class="screen-header__side screen-header__side--left">
      <span class="screen-header__tag">教学演示</span>
      <span class="screen-header__source">数据源：{{ dataSource.label }}</span>
    </div>
    <div class="screen-header__center">
      <h1 class="screen-header__title">
        <span class="screen-header__zh">如意数据大屏</span>
        <span class="screen-header__en">RuyiBigScreen</span>
      </h1>
      <span class="screen-header__line"></span>
    </div>
    <div class="screen-header__side screen-header__side--right">
      <span class="screen-header__time">{{ formatTime(now) }}</span>
      <span class="screen-header__date">{{ formatDate(now) }}</span>
    </div>
  </header>
</template>

<style scoped>
.screen-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 24px;
}

.screen-header__center {
  position: relative;
  text-align: center;
}

.screen-header__title {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin: 0;
}

.screen-header__zh {
  font-size: 30px;
  font-weight: 800;
  letter-spacing: 6px;
  background: linear-gradient(90deg, #8fdcff, #5b8cff 55%, #7d5bff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 18px rgba(54, 226, 255, 0.35);
}

.screen-header__en {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 3px;
  color: rgba(150, 190, 240, 0.7);
}

.screen-header__line {
  display: block;
  height: 2px;
  margin: 6px auto 0;
  width: 380px;
  background: linear-gradient(90deg, transparent, #36e2ff, transparent);
}

.screen-header__side {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 240px;
}

.screen-header__side--right {
  justify-content: flex-end;
}

.screen-header__tag,
.screen-header__source {
  padding: 4px 10px;
  font-size: 12px;
  border-radius: 4px;
  border: 1px solid rgba(64, 158, 255, 0.35);
  color: rgba(180, 210, 245, 0.9);
  background: rgba(20, 50, 95, 0.4);
}

.screen-header__time {
  font-size: 22px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #d6ecff;
  letter-spacing: 1px;
}

.screen-header__date {
  font-size: 13px;
  color: rgba(160, 195, 235, 0.8);
}
</style>
