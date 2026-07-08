<script setup lang="ts">
import type { ActivityItem } from '@/types/dashboard'
import { formatTime } from '@/utils/format'

defineProps<{
  items: ActivityItem[]
}>()

const levelText: Record<ActivityItem['level'], string> = {
  info: '信息',
  warning: '警告',
  error: '严重',
}
</script>

<template>
  <ul class="activity-list">
    <li v-for="item in items" :key="item.id" class="activity-list__item" :class="`is-${item.level}`">
      <span class="activity-list__time">{{ formatTime(new Date(`1970-01-01T${item.time}Z`)) }}</span>
      <span class="activity-list__badge">{{ levelText[item.level] }}</span>
      <span class="activity-list__msg">{{ item.message }}</span>
    </li>
    <li v-if="!items.length" class="activity-list__empty">暂无动态</li>
  </ul>
</template>

<style scoped>
.activity-list {
  list-style: none;
  margin: 0;
  padding: 0;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.activity-list__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  font-size: 13px;
  border-radius: 4px;
  background: rgba(20, 42, 82, 0.35);
  border-left: 3px solid #36e2ff;
}

.activity-list__item.is-warning {
  border-left-color: #ffb454;
}
.activity-list__item.is-error {
  border-left-color: #ff7a85;
}

.activity-list__time {
  font-variant-numeric: tabular-nums;
  color: rgba(170, 200, 240, 0.7);
}

.activity-list__badge {
  flex: none;
  padding: 1px 8px;
  font-size: 11px;
  border-radius: 3px;
  color: #0b1a33;
  background: #36e2ff;
}

.activity-list__item.is-warning .activity-list__badge {
  background: #ffb454;
}
.activity-list__item.is-error .activity-list__badge {
  background: #ff7a85;
}

.activity-list__msg {
  color: #d6ecff;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-list__empty {
  color: rgba(170, 200, 240, 0.6);
  text-align: center;
  padding: 20px;
}
</style>
