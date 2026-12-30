<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Sun, Moon, Search, Menu, X, ArrowUp, Archive, Rss } from 'lucide-vue-next'
import { useTheme } from './utils/theme.js'
import { githubHref } from './data/contact.js'
import GitHubIcon from './components/icons/contact/GitHubIcon.vue'
import Profile from './components/Profile.vue'

const route = useRoute()
const router = useRouter()
const theme = useTheme()
const simafri = import.meta.env.MODE === 'simafri'
const menuOpen = ref(false)
const menuButton = ref(null)
const scrolled = ref(false)
const links = [['/', '首页'], ['/project/', '项目'], ['/experience/', '经验'], ['/about/', '关于']]
const showProfile = computed(() => route.meta.section !== '/about/')

watch(() => route.fullPath, () => { menuOpen.value = false })
function closeMenu() {
  menuOpen.value = false
  menuButton.value.focus()
}
function prepareArticle(event) {
  const link = event.target.closest('a[href^="/blog/"]')
  if (!link || link.contains(event.relatedTarget) || navigator.connection?.saveData) return
  const post = router.resolve(link.pathname).meta.post
  // The navigation guard still handles direct visits and clicks without a hover.
  post?.load().catch(() => {})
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
      <RouterLink class="brand" to="/">
        <img class="brand-light" src="/images/AMBox.svg" width="30" height="30" alt="">
        <img class="brand-dark" src="/images/AMBox-on-dark.svg" width="30" height="30" alt="">
        BlogBox
      </RouterLink>
      <nav aria-label="主导航" @keydown.esc="menuOpen && closeMenu()"
        @focusout="!$event.currentTarget.contains($event.relatedTarget) && (menuOpen = false)">
        <button ref="menuButton" class="tool menu-toggle" aria-label="导航菜单"
          :aria-expanded="menuOpen" aria-controls="nav-links" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" :size="20"/><Menu v-else :size="20"/>
        </button>
        <div id="nav-links" :class="{ open: menuOpen }">
          <RouterLink v-for="[path, label] in links" :key="path" :to="path"
            :class="{ active: route.meta.section === path }" @click="menuOpen = false">{{ label }}</RouterLink>
        </div>
      </nav>
      <div class="tools" @click="menuOpen = false">
        <RouterLink class="tool" to="/search/" exact-active-class="active" aria-label="搜索文章" title="搜索文章">
          <Search :size="18"/>
        </RouterLink>
        <button class="tool theme" aria-label="切换主题" title="切换主题" @click="theme.toggle($event)">
          <Sun class="sun" :size="19"/><Moon class="moon" :size="18"/>
        </button>
      </div>
    </div>
  </header>
  <main @click="menuOpen = false" @pointerover="prepareArticle" @focusin="prepareArticle">
    <RouterView v-if="route.meta.post" :key="route.path"/>
    <div v-else class="wrap layout" :class="{ solo: !showProfile }">
      <div class="page" :key="route.path">
        <h1 :class="{ sr: route.path === '/' }">{{ route.meta.title.split(' · ')[0] }}</h1>
        <RouterView/>
      </div>
      <Profile v-if="showProfile"/>
    </div>
    <button v-if="scrolled" class="to-top panel" aria-label="返回顶部" @click="backToTop"><ArrowUp :size="18"/></button>
  </main>
  <footer class="wrap">
    <span>© 2026 AM · <RouterLink to="/">BlogBox</RouterLink>
      <template v-if="simafri && route.path === '/'">
        · <a href="https://www.simafri.com/en/vps/" rel="sponsored">Powered by Simafri VPS</a>
      </template>
    </span>
    <nav aria-label="站点链接">
      <RouterLink to="/archives/"><Archive :size="15"/>文章归档</RouterLink>
      <a :href="githubHref + '/BlogBox'" target="_blank" rel="noopener noreferrer">
        <GitHubIcon color="currentColor" :size="17" aria-hidden="true"/>站点源码
      </a>
      <a href="/atom.xml" title="订阅 Atom 源"><Rss :size="15"/>RSS 订阅</a>
    </nav>
  </footer>
</template>
