<script setup>
import { ref } from 'vue'
import CustomCursor from './components/CustomCursor.vue'
import Loading from './components/Loading.vue'
import DefaultLayout from './layout/DefaultLayout.vue'

const isAppReady = ref(false)

const onLoadingComplete = () => {
  isAppReady.value = true
}
</script>

<template>
  <Loading v-if="!isAppReady" @complete="onLoadingComplete" />
  <CustomCursor />
  <div class="app-scroll-container" data-app-scroll-container>
    <DefaultLayout />
  </div>
</template>

<style scoped>
.app-scroll-container {
  position: fixed;
  inset: 0;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-gutter: stable;
  background-color: var(--glass-bg-color);
  background-image: var(--glass-bg-gradient);
  color: var(--glass-text-color);
  transition: var(--theme-page-transition);
}
</style>
