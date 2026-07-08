<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { observeResize } from '@/utils/resize'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

const stage = ref<HTMLDivElement | null>(null)
const scale = ref(1)

function fit() {
  if (!stage.value) return
  const w = window.innerWidth
  const h = window.innerHeight
  scale.value = Math.min(w / DESIGN_WIDTH, h / DESIGN_HEIGHT)
}

let handle: ReturnType<typeof observeResize> | null = null

onMounted(() => {
  fit()
  handle = observeResize(() => stage.value, fit)
  window.addEventListener('resize', fit)
})

onBeforeUnmount(() => {
  handle?.disconnect()
  window.removeEventListener('resize', fit)
})
</script>

<template>
  <div class="big-screen-layout">
    <div
      ref="stage"
      class="big-screen-layout__stage"
      :style="{
        width: DESIGN_WIDTH + 'px',
        height: DESIGN_HEIGHT + 'px',
        transform: `translate(-50%, -50%) scale(${scale})`,
      }"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.big-screen-layout {
  position: fixed;
  inset: 0;
  overflow: hidden;
  background: #050b1a;
}

.big-screen-layout__stage {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: center center;
}
</style>
