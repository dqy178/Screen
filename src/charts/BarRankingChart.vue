<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { RankingItem } from '@/types/dashboard'
import BaseChart from '@/components/BaseChart.vue'

const props = defineProps<{
  data: RankingItem[]
}>()

const palette = ['#36e2ff', '#5b8cff', '#7d5bff', '#3ef0a8', '#ffb454']

const option = computed<EChartsOption>(() => {
  const sorted = [...props.data].sort((a, b) => a.value - b.value)
  return {
    grid: { top: 12, right: 60, bottom: 8, left: 60 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'value', show: false },
    yAxis: {
      type: 'category',
      data: sorted.map((d) => d.city),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#cfe2ff', fontSize: 12 },
    },
    series: [
      {
        type: 'bar',
        data: sorted.map((d, i) => ({
          value: d.value,
          itemStyle: {
            borderRadius: [0, 8, 8, 0],
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: 'rgba(54,226,255,0.25)' },
                { offset: 1, color: palette[i % palette.length] },
              ],
            },
          },
        })),
        barWidth: 14,
        label: {
          show: true,
          position: 'right',
          color: '#cfe2ff',
          fontSize: 12,
          formatter: '{c}',
        },
      },
    ],
  }
})
</script>

<template>
  <BaseChart :option="option" data-testid="bar-ranking-chart" />
</template>
