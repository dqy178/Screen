<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <section class="base-panel">
    <header class="base-panel__head">
      <span class="base-panel__deco"></span>
      <h3 class="base-panel__title">{{ title }}</h3>
      <span v-if="subtitle" class="base-panel__subtitle">{{ subtitle }}</span>
      <span class="base-panel__right"><slot name="extra" /></span>
    </header>
    <div class="base-panel__body">
      <slot />
    </div>
    <span class="base-panel__corner base-panel__corner--tl"></span>
    <span class="base-panel__corner base-panel__corner--tr"></span>
    <span class="base-panel__corner base-panel__corner--bl"></span>
    <span class="base-panel__corner base-panel__corner--br"></span>
  </section>
</template>

<style scoped>
.base-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 12px 16px 14px;
  background: linear-gradient(180deg, rgba(18, 38, 72, 0.55), rgba(10, 22, 46, 0.35));
  border: 1px solid rgba(64, 158, 255, 0.25);
  border-radius: 6px;
  box-shadow: inset 0 0 24px rgba(20, 80, 160, 0.12);
  backdrop-filter: blur(2px);
}

.base-panel__head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.base-panel__deco {
  width: 4px;
  height: 16px;
  border-radius: 2px;
  background: linear-gradient(180deg, #36e2ff, #5b8cff);
  box-shadow: 0 0 8px rgba(54, 226, 255, 0.8);
}

.base-panel__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #d6ecff;
}

.base-panel__subtitle {
  font-size: 12px;
  color: rgba(150, 190, 240, 0.7);
}

.base-panel__right {
  margin-left: auto;
}

.base-panel__body {
  flex: 1;
  min-height: 0;
}

.base-panel__corner {
  position: absolute;
  width: 10px;
  height: 10px;
  border-color: #36e2ff;
  border-style: solid;
  border-width: 0;
}

.base-panel__corner--tl {
  top: -1px;
  left: -1px;
  border-top-width: 2px;
  border-left-width: 2px;
}
.base-panel__corner--tr {
  top: -1px;
  right: -1px;
  border-top-width: 2px;
  border-right-width: 2px;
}
.base-panel__corner--bl {
  bottom: -1px;
  left: -1px;
  border-bottom-width: 2px;
  border-left-width: 2px;
}
.base-panel__corner--br {
  bottom: -1px;
  right: -1px;
  border-bottom-width: 2px;
  border-right-width: 2px;
}
</style>
