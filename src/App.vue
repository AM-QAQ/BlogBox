<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Sun, Moon, Menu, X, ArrowUp } from 'lucide-vue-next'
import { useTheme } from './utils/theme.js'
import Profile from './components/Profile.vue'

const route = useRoute()
const showProfile = computed(() => route.meta.section !== '/contact/')
const theme = useTheme()
const menuOpen = ref(false)
const scrolled = ref(false)
const links = [['/', '首页'], ['/project/', '项目'], ['/experience/', '经验'], ['/about/', '关于'], ['/contact/', '联系']]
watch(() => route.fullPath, () => { menuOpen.value = false })
function scroll() { scrolled.value = window.scrollY > 500 }
function backToTop() { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }
onMounted(() => {
  scroll()
  window.addEventListener('scroll', scroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', scroll))
</script>

<template>
  <header class="mast" @keydown.esc="menuOpen = false">
    <div class="wrap bar">
      <RouterLink class="brand" to="/" @click="menuOpen = false">
        <img src="/images/logo-light.png" alt="" width="46" height="28">
        BlogBox
      </RouterLink>
      <nav aria-label="主导航" id="nav" :class="{ open: menuOpen }">
        <RouterLink v-for="[path, label] in links" :key="path" :to="path"
          :class="{ active: route.meta.section === path }" @click="menuOpen = false">{{ label }}</RouterLink>
      </nav>
      <div class="controls">
        <button class="round theme" aria-label="切换主题" title="切换主题" @click="theme.toggle($event)">
          <Sun class="sun" :size="20"/><Moon class="moon" :size="19"/>
        </button>
        <button class="round menu" aria-label="导航菜单" :aria-expanded="menuOpen" aria-controls="nav" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen"/><Menu v-else/>
        </button>
      </div>
    </div>
  </header>
  <main @click="menuOpen = false">
    <template v-if="!route.meta.post">
      <div class="landscape">
        <div class="wrap">
          <div class="signature">AM <span></span> DEV JOURNAL</div>
          <h1>{{ route.path === '/' ? '开发手记' : route.meta.title.split(' · ')[0] }}</h1>
        </div>
      </div>
      <div class="wrap layout" :class="{ 'layout-solo': !showProfile }">
        <Profile v-if="showProfile"/>
        <RouterView/>
      </div>
    </template>
    <RouterView v-else :key="route.path"/>
  </main>
  <footer class="wrap"><span>© 2026 AM</span><RouterLink to="/">BlogBox</RouterLink></footer>
  <button v-if="scrolled" class="round to-top" aria-label="返回顶部" @click="backToTop"><ArrowUp :size="19"/></button>
</template>
