<script setup lang="ts">
import { computed } from 'vue'
import type { SummaryMetric } from '@/types/dashboard'
import { formatCompact, formatTrend } from '@/utils/format'

const props = defineProps<{
  metric: SummaryMetric
}>()

const valueText = computed(() =>
  props.metric.key === 'health' ? props.metric.value.toFixed(1) : formatCompact(props.metric.value)
)

const up = computed(() => props.metric.trend >= 0)
</script>

<template>
  <div class="metric-card" :style="{ '--accent': metric.color }" data-testid="metric-card">
    <div class="metric-card__bar"></div>
    <div class="metric-card__body">
      <div class="metric-card__label">{{ metric.label }}</div>
      <div class="metric-card__value">
        {{ valueText }}<span class="metric-card__unit">{{ metric.unit }}</span>
      </div>
      <div class="metric-card__trend" :class="{ 'is-down': !up }">
        <span class="metric-card__arrow">{{ up ? '▲' : '▼' }}</span>
        {{ formatTrend(metric.trend) }}
        <span class="metric-card__desc">较昨日</span>
      </div>
    </div>
    <div class="metric-card__spark" aria-hidden="true"></div>
  </div>
</template>

<style scoped>
.metric-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  height: 100%;
  padding: 14px 18px;
  overflow: hidden;
  background: linear-gradient(135deg, rgba(20, 42, 82, 0.6), rgba(10, 22, 46, 0.35));
  border: 1px solid rgba(64, 158, 255, 0.22);
  border-radius: 6px;
}

.metric-card__bar {
  width: 4px;
  align-self: stretch;
  border-radius: 2px;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}

.metric-card__body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-card__label {
  font-size: 13px;
  color: rgba(170, 200, 240, 0.85);
  letter-spacing: 1px;
}

.metric-card__value {
  font-size: 30px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #eaf6ff;
  line-height: 1;
  text-shadow: 0 0 14px var(--accent);
}

.metric-card__unit {
  margin-left: 4px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(160, 195, 235, 0.8);
}

.metric-card__trend {
  font-size: 12px;
  color: #3ef0a8;
}

.metric-card__trend.is-down {
  color: #ff7a85;
}

.metric-card__arrow {
  margin-right: 2px;
}

.metric-card__desc {
  margin-left: 6px;
  color: rgba(160, 195, 235, 0.6);
}

.metric-card__spark {
  position: absolute;
  right: -20px;
  bottom: -20px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--accent), transparent 70%);
  opacity: 0.18;
}
</style>
