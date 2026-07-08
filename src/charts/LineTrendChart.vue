<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { TrendPoint } from '@/types/dashboard'
import BaseChart from '@/components/BaseChart.vue'

const props = defineProps<{
  data: TrendPoint[]
}>()

const option = computed<EChartsOption>(() => {
  const times = props.data.map((d) => d.time)
  const visits = props.data.map((d) => d.visits)
  const orders = props.data.map((d) => d.orders)
  return {
    grid: { top: 40, right: 16, bottom: 28, left: 44 },
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['访问量', '订单数'],
      right: 10,
      top: 4,
      textStyle: { color: '#a9c9f0' },
      itemWidth: 12,
      itemHeight: 8,
    },
    xAxis: {
      type: 'category',
      data: times,
      boundaryGap: false,
      axisLine: { lineStyle: { color: 'rgba(120,160,220,0.4)' } },
      axisLabel: { color: 'rgba(170,200,240,0.8)', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(120,160,220,0.12)' } },
      axisLabel: { color: 'rgba(170,200,240,0.8)', fontSize: 11 },
    },
    series: [
      {
        name: '访问量',
        type: 'line',
        smooth: true,
        showSymbol: false,
        data: visits,
        lineStyle: { width: 2, color: '#36e2ff' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(54,226,255,0.35)' },
              { offset: 1, color: 'rgba(54,226,255,0.02)' },
            ],
          },
        },
      },
      {
        name: '订单数',
        type: 'line',
        smooth: true,
        showSymbol: false,
        data: orders,
        lineStyle: { width: 2, color: '#7d5bff' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(125,91,255,0.25)' },
              { offset: 1, color: 'rgba(125,91,255,0.02)' },
            ],
          },
        },
      },
    ],
  }
})
</script>

<template>
  <BaseChart :option="option" data-testid="line-trend-chart" />
</template>
