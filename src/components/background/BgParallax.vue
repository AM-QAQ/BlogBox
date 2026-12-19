<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useUserStore } from '@/utils/store.js'

const user = useUserStore()
const warm = ref(false)
let cancelWarmup

function scheduleWarmup() {
  const load = () => { warm.value = true }
  if (window.requestIdleCallback) {
    const id = window.requestIdleCallback(load, { timeout: 3000 })
    cancelWarmup = () => window.cancelIdleCallback(id)
  } else {
    const id = setTimeout(load, 1200)
    cancelWarmup = () => clearTimeout(id)
  }
}

onMounted(() => {
  if (document.readyState === 'complete') scheduleWarmup()
  else window.addEventListener('load', scheduleWarmup, { once: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('load', scheduleWarmup)
  cancelWarmup?.()
})
</script>

<template>
  <div class="parallax-header" aria-hidden="true">
    <div v-for="theme in ['dark', 'light']" :key="theme"
         class="parallax-layer"
         :class="[warm || user.theme === theme ? theme : '', { 'parallax-layer--active': user.theme === theme }]" />
  </div>
</template>

<style scoped>
.dark { background-image: url('@/assets/images/background-dark.webp'); }
.light { background-image: url('@/assets/images/background-light.webp'); }

@media (max-width: 800px) {
  .dark { background-image: url('@/assets/images/background-dark-small.webp'); }
  .light { background-image: url('@/assets/images/background-light-small.webp'); }
}
.parallax-header {
  position: relative;
  height: 600px;
  width: 95%;
  margin: 0 auto;
  border-radius: var(--glass-border-radius);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  background-color: var(--glass-bg-color);
  pointer-events: none;
}

.parallax-layer {
  position: absolute;
  inset: 0;
  /* 保留 fixed 背景，继续维持当前项目的视差视觉特征。 */
  background-attachment: fixed;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  opacity: 0;
  /* 主题切换时只做透明度过渡，避免重新切换 background-image。 */
  transition: opacity 0.24s ease;
  will-change: opacity;
  pointer-events: none;
}

.parallax-layer--active {
  opacity: 1;
}
</style>
