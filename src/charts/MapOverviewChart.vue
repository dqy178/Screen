<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { MapPoint } from '@/types/dashboard'
import BaseChart from '@/components/BaseChart.vue'

const props = defineProps<{
  data: MapPoint[]
}>()

// 城市经纬度（用于态势总览布局，无需 geojson 地图数据）
const COORDS: Record<string, [number, number]> = {
  北京: [116.4, 39.9],
  上海: [121.47, 31.23],
  广州: [113.26, 23.13],
  深圳: [114.06, 22.55],
  杭州: [120.15, 30.27],
  成都: [104.07, 30.66],
  武汉: [114.3, 30.6],
  西安: [108.95, 34.27],
  南京: [118.78, 32.04],
  重庆: [106.55, 29.56],
  天津: [117.2, 39.13],
  苏州: [120.62, 31.32],
  长沙: [112.94, 28.23],
  郑州: [113.65, 34.76],
  青岛: [120.38, 36.07],
}

const CENTER: [number, number] = COORDS['北京']

const maxValue = computed(() => props.data.reduce((m, d) => Math.max(m, d.value), 1))

const option = computed<EChartsOption>(() => {
  const points = props.data.map((d) => ({ ...d, coord: COORDS[d.name] })).filter((d) => d.coord)

  const scatter = points.map((d) => ({
    name: d.name,
    value: [d.coord![0], d.coord![1], d.value],
  }))

  const lines = points
    .filter((d) => d.name !== '北京')
    .map((d) => ({
      coords: [CENTER, d.coord!],
      value: d.value,
    }))

  return {
    tooltip: {
      trigger: 'item',
      formatter: (p: any) =>
        p.seriesType === 'lines' ? '交通/数据链路' : `${p.name}<br/>活跃量：${p.value[2].toLocaleString()}`,
    },
    grid: { top: 10, right: 10, bottom: 10, left: 10 },
    xAxis: {
      type: 'value',
      min: 100,
      max: 125,
      show: false,
    },
    yAxis: {
      type: 'value',
      min: 20,
      max: 42,
      show: false,
    },
    series: [
      {
        name: 'link',
        type: 'lines',
        coordinateSystem: 'cartesian2d',
        data: lines,
        lineStyle: {
          color: '#36e2ff',
          width: 1,
          opacity: 0.35,
          curveness: 0.3,
        },
        effect: {
          show: true,
          period: 4,
          trailLength: 0.4,
          symbol: 'arrow',
          symbolSize: 5,
          color: '#8fe9ff',
        },
        zlevel: 1,
      },
      {
        name: 'city',
        type: 'effectScatter',
        coordinateSystem: 'cartesian2d',
        data: scatter,
        symbolSize: (val: any) => 8 + (val[2] / maxValue.value) * 22,
        rippleEffect: { brushType: 'stroke', scale: 3 },
        itemStyle: {
          color: '#36e2ff',
          shadowBlur: 12,
          shadowColor: '#36e2ff',
        },
        label: {
          show: true,
          position: 'right',
          formatter: '{b}',
          color: '#cfe2ff',
          fontSize: 11,
        },
        zlevel: 2,
      },
    ],
  }
})
</script>

<template>
  <BaseChart :option="option" data-testid="map-overview-chart" />
</template>
