<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Giscus from '@giscus/vue'
import { useTheme } from '../utils/theme.js'

defineProps({ path: { type: String, required: true } })
const theme = useTheme()
const section = ref(null)
const state = ref('idle')
const nearby = ref(false)
let observer, timer

function load() {
  state.value = 'loading'
  timer = setTimeout(() => { state.value = 'unavailable' }, 15000)
}

function onMessage(event) {
  if (event.origin !== 'https://giscus.app' || !event.data?.giscus) return
  const frame = section.value.querySelector('giscus-widget')?.shadowRoot?.querySelector('iframe')
  if (!frame || event.source !== frame.contentWindow) return
  const { resizeHeight, error } = event.data.giscus
  // A new post has no discussion until the first comment or reaction.
  if (error?.includes('not installed')) state.value = 'unavailable'
  else if (resizeHeight || error?.includes('Discussion not found')) state.value = 'ready'
  else return
  clearTimeout(timer)
}

onMounted(() => {
  window.addEventListener('message', onMessage)
  if (!window.IntersectionObserver) {
    nearby.value = true
    return load()
  }
  // The widget must handle the GitHub sign-in callback immediately.
  if (new URLSearchParams(location.search).has('giscus')) load()
  observer = new IntersectionObserver(([entry]) => {
    nearby.value = entry.isIntersecting
    if (nearby.value && state.value === 'idle') load()
  }, { rootMargin: '240px 0px' })
  observer.observe(section.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
  observer?.disconnect()
  clearTimeout(timer)
})
</script>

<template>
  <section id="comments" ref="section" :class="{ nearby }" aria-label="文章评论" :data-thread="path">
    <div v-if="state === 'unavailable'" class="notice" role="status">
      <span>评论暂时无法加载</span>
      <button type="button" @click="load">重新加载</button>
      <a href="https://github.com/AM-QAQ/BlogBox/discussions" target="_blank" rel="noopener noreferrer">前往 GitHub 讨论区 ↗</a>
    </div>
    <template v-else>
      <div v-if="state === 'loading'" class="notice" role="status">正在加载评论…</div>
      <Giscus v-if="state !== 'idle'" id="giscus" repo="AM-QAQ/BlogBox" repo-id="R_kgDOWZG-BA"
        category="Announcements" category-id="DIC_kwDOWZG-BM4DN5w6"
        mapping="specific" :term="path" strict="1" reactions-enabled="1"
        input-position="top" :theme="theme.mode" lang="zh-CN"/>
    </template>
  </section>
</template>

<style scoped>
#comments { border-top: 1px solid var(--line); padding-block: 28px 12px; min-height: 414px; }
#comments:has(.notice button) { min-height: 0; }
#giscus { display: block; width: 100%; }
.notice {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px 16px;
  color: var(--muted);
  font-size: 14px;
  padding: 24px 8px;
  background: var(--soft);
  border-radius: 10px;
}
.notice a, .notice button { color: var(--accent); padding-block: 10px; }
.notice :is(a, button):hover { text-decoration: underline; }
@media (max-width: 940px) {
  #comments { padding-block: 20px 36px; }
}
@media (max-width: 540px) {
  .notice span { width: 100%; text-align: center; }
}
</style>
