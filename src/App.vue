<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Sun, Moon, ChevronDown, Ellipsis, ArrowUp } from 'lucide-vue-next'
import { useTheme } from './utils/theme.js'
import Profile from './components/Profile.vue'

const route = useRoute()
const theme = useTheme()
const menuOpen = ref(false)
const menuButton = ref(null)
const scrolled = ref(false)
const links = [['/', '首页'], ['/archives/', '归档'], ['/tags/', '标签'], ['/search/', '搜索']]
const more = [['/project/', '项目'], ['/experience/', '经验'], ['/about/', '关于'], ['/contact/', '联系']]
const section = computed(() => more.find(([path]) => route.meta.section === path))
const showProfile = computed(() => !['/contact/', '/about/'].includes(route.meta.section))

watch(() => route.fullPath, () => { menuOpen.value = false })
function closeMenu() {
  menuOpen.value = false
  menuButton.value.focus()
}
function scroll() { scrolled.value = window.scrollY > 500 }
function backToTop() { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }
onMounted(() => {
  scroll()
  window.addEventListener('scroll', scroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', scroll))
</script>

<template>
  <header class="mast">
    <div class="wrap bar">
      <RouterLink class="brand" to="/">BlogBox</RouterLink>
      <nav aria-label="主导航">
        <RouterLink v-for="[path, label] in links" :key="path" :to="path"
          :class="{ active: route.meta.section === path }">{{ label }}</RouterLink>
        <div class="more" @keydown.esc="closeMenu"
          @focusout="!$event.currentTarget.contains($event.relatedTarget) && (menuOpen = false)">
          <button ref="menuButton" :class="{ active: section || menuOpen }" aria-label="更多页面"
            :aria-expanded="menuOpen" aria-controls="more-links" @click="menuOpen = !menuOpen">
            <span>{{ section?.[1] || '更多' }}</span><ChevronDown :size="14"/><Ellipsis :size="18"/>
          </button>
          <div id="more-links" v-show="menuOpen" class="panel">
            <RouterLink v-for="[path, label] in more" :key="path" :to="path"
              :class="{ active: route.meta.section === path }" @click="menuOpen = false">{{ label }}</RouterLink>
          </div>
        </div>
      </nav>
      <button class="theme" aria-label="切换主题" title="切换主题" @click="theme.toggle($event)">
        <Sun class="sun" :size="19"/><Moon class="moon" :size="18"/>
      </button>
    </div>
  </header>
  <main @click="menuOpen = false">
    <RouterView v-if="route.meta.post" :key="route.path"/>
    <div v-else class="wrap layout" :class="{ solo: !showProfile }">
      <div class="page" :key="route.path">
        <h1 :class="{ sr: route.path === '/' }">{{ route.meta.title.split(' · ')[0] }}</h1>
        <RouterView/>
      </div>
      <Profile v-if="showProfile"/>
    </div>
  </main>
  <footer class="wrap">
    <span>© 2026 AM · <RouterLink to="/">BlogBox</RouterLink></span>
    <nav aria-label="站点链接">
      <RouterLink v-for="[path, label] in more" :key="path" :to="path">{{ label }}</RouterLink>
      <a href="/atom.xml">Atom</a>
    </nav>
  </footer>
  <button v-if="scrolled" class="to-top panel" aria-label="返回顶部" @click="backToTop"><ArrowUp :size="18"/></button>
</template>
