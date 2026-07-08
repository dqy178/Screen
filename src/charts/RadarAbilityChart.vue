<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { RadarAbility } from '@/types/dashboard'
import BaseChart from '@/components/BaseChart.vue'

const props = defineProps<{
  data: RadarAbility | null
}>()

const option = computed<EChartsOption>(() => {
  if (!props.data) return {}
  return {
    tooltip: { trigger: 'item' },
    legend: {
      bottom: 0,
      textStyle: { color: '#cfe2ff', fontSize: 12 },
      data: props.data.series.map((s) => s.name),
    },
    radar: {
      indicator: props.data.indicators,
      radius: '62%',
      center: ['50%', '46%'],
      axisName: { color: '#bcd8ff', fontSize: 12 },
      splitLine: { lineStyle: { color: 'rgba(120,160,220,0.25)' } },
      splitArea: {
        areaStyle: {
          color: ['rgba(54,226,255,0.04)', 'rgba(91,140,255,0.08)'],
        },
      },
      axisLine: { lineStyle: { color: 'rgba(120,160,220,0.3)' } },
    },
    series: [
      {
        type: 'radar',
        data: props.data.series.map((s, i) => ({
          name: s.name,
          value: s.value,
          symbolSize: 4,
          lineStyle: { width: 2, color: i === 0 ? '#36e2ff' : '#7d5bff' },
          areaStyle: {
            color: i === 0 ? 'rgba(54,226,255,0.25)' : 'rgba(125,91,255,0.18)',
          },
          itemStyle: { color: i === 0 ? '#36e2ff' : '#7d5bff' },
        })),
      },
    ],
  }
})
</script>

<template>
  <BaseChart :option="option" data-testid="radar-ability-chart" />
</template>
