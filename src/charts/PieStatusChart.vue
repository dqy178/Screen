<script setup lang="ts">
import { computed } from 'vue'
import type { EChartsOption } from 'echarts'
import type { CategoryItem } from '@/types/dashboard'
import BaseChart from '@/components/BaseChart.vue'

const props = defineProps<{
  data: CategoryItem[]
}>()

const option = computed<EChartsOption>(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: {
    orient: 'vertical',
    right: 6,
    top: 'center',
    textStyle: { color: '#cfe2ff', fontSize: 12 },
    itemWidth: 10,
    itemHeight: 10,
  },
  series: [
    {
      name: '分类占比',
      type: 'pie',
      radius: ['42%', '68%'],
      center: ['38%', '52%'],
      avoidLabelOverlap: true,
      itemStyle: {
        borderColor: 'rgba(8,18,38,0.6)',
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' },
      },
      data: props.data.map((d) => ({
        name: d.name,
        value: d.value,
        itemStyle: { color: d.color },
      })),
    },
  ],
}))
</script>

<template>
  <BaseChart :option="option" data-testid="pie-status-chart" />
</template>
