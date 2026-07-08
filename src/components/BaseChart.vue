<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { observeResize } from '@/utils/resize'

const props = defineProps<{
  option: EChartsOption
  loading?: boolean
}>()

const el = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null
let handle: ReturnType<typeof observeResize> | null = null

function render() {
  if (!chart) return
  chart.setOption(props.option, true)
}

onMounted(() => {
  if (!el.value) return
  chart = echarts.init(el.value, undefined, { renderer: 'canvas' })
  render()
  handle = observeResize(() => el.value, () => chart?.resize())
})

watch(
  () => props.option,
  () => render(),
  { deep: true }
)

watch(
  () => props.loading,
  (v) => {
    if (!chart) return
    if (v) chart.showLoading('default', { maskColor: 'rgba(8,18,38,0.4)', textColor: '#36e2ff' })
    else chart.hideLoading()
  }
)

onBeforeUnmount(() => {
  handle?.disconnect()
  chart?.dispose()
  chart = null
})
</script>

<template>
  <div ref="el" class="base-chart" data-chart="true" data-testid="chart-container"></div>
</template>

<style scoped>
.base-chart {
  width: 100%;
  height: 100%;
}
</style>
