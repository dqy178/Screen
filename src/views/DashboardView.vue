<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useDashboardStore } from '@/stores/dashboardStore'
import ScreenHeader from '@/components/ScreenHeader.vue'
import BasePanel from '@/components/BasePanel.vue'
import MetricCard from '@/components/MetricCard.vue'
import ActivityList from '@/components/ActivityList.vue'
import LineTrendChart from '@/charts/LineTrendChart.vue'
import BarRankingChart from '@/charts/BarRankingChart.vue'
import PieStatusChart from '@/charts/PieStatusChart.vue'
import RadarAbilityChart from '@/charts/RadarAbilityChart.vue'
import MapOverviewChart from '@/charts/MapOverviewChart.vue'
import { formatTime } from '@/utils/format'

const store = useDashboardStore()
const { loading, error, summary, trend, categories, ranking, radar, activities, map, lastUpdated } =
  storeToRefs(store)

onMounted(() => {
  store.fetchAll()
})
</script>

<template>
  <div class="dashboard">
    <ScreenHeader class="dashboard__header" />

    <div class="dashboard__metrics" data-testid="metrics-row">
      <MetricCard v-for="m in summary" :key="m.key" :metric="m" class="dashboard__metric" />
    </div>

    <main class="dashboard__main">
      <div class="dashboard__col dashboard__col--left">
        <BasePanel title="访问趋势" subtitle="近 12 小时" class="dashboard__panel">
          <LineTrendChart :data="trend" />
        </BasePanel>
        <BasePanel title="分类占比" subtitle="业务分布" class="dashboard__panel">
          <PieStatusChart :data="categories" />
        </BasePanel>
      </div>

      <div class="dashboard__col dashboard__col--center">
        <BasePanel
          title="全国态势总览"
          subtitle="实时活跃分布"
          class="dashboard__panel dashboard__panel--center"
        >
          <MapOverviewChart :data="map" />
        </BasePanel>
      </div>

      <div class="dashboard__col dashboard__col--right">
        <BasePanel title="城市排名" subtitle="活跃量 TOP" class="dashboard__panel">
          <BarRankingChart :data="ranking" />
        </BasePanel>
        <BasePanel title="能力雷达" subtitle="系统多维评估" class="dashboard__panel">
          <RadarAbilityChart :data="radar" />
        </BasePanel>
      </div>
    </main>

    <footer class="dashboard__footer">
      <BasePanel title="实时动态" subtitle="系统事件流">
        <template #extra>
          <span v-if="lastUpdated" class="dashboard__updated">
            更新于 {{ formatTime(new Date(lastUpdated)) }}
          </span>
        </template>
        <ActivityList :items="activities" />
      </BasePanel>
    </footer>

    <div v-if="loading" class="dashboard__loading">数据加载中…</div>
    <div v-if="error" class="dashboard__error">加载失败：{{ error }}</div>
  </div>
</template>

<style scoped>
.dashboard {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 14px 20px 18px;
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(1200px 600px at 50% -10%, rgba(36, 90, 170, 0.25), transparent 60%),
    radial-gradient(900px 500px at 10% 110%, rgba(91, 140, 255, 0.12), transparent 60%),
    radial-gradient(900px 500px at 90% 110%, rgba(125, 91, 255, 0.12), transparent 60%), #050b1a;
  background-image:
    linear-gradient(rgba(54, 226, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(54, 226, 255, 0.04) 1px, transparent 1px);
  background-size:
    40px 40px,
    40px 40px,
    100% 100%;
}

.dashboard__header {
  flex: none;
  height: 86px;
}

.dashboard__metrics {
  flex: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  height: 116px;
  margin: 10px 0;
}

.dashboard__main {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 460px 1fr 460px;
  gap: 16px;
}

.dashboard__col {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  min-height: 0;
}

.dashboard__col--center {
  grid-template-rows: 1fr;
}

.dashboard__panel {
  min-height: 0;
}

.dashboard__panel--center {
  min-height: 0;
}

.dashboard__footer {
  flex: none;
  height: 210px;
  margin-top: 16px;
}

.dashboard__updated {
  font-size: 12px;
  color: rgba(160, 195, 235, 0.7);
}

.dashboard__loading,
.dashboard__error {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  z-index: 10;
}

.dashboard__loading {
  background: rgba(10, 30, 60, 0.85);
  border: 1px solid rgba(64, 158, 255, 0.4);
  color: #cfe2ff;
}

.dashboard__error {
  background: rgba(60, 10, 20, 0.85);
  border: 1px solid rgba(255, 122, 133, 0.5);
  color: #ffb0b6;
}
</style>
