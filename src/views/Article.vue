<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Clock3, ListTree, ChevronDown, MessageSquare } from 'lucide-vue-next'
import ArticleComments from '../components/ArticleComments.vue'
import PostDemo from '../components/PostDemo.vue'
import PostTitle from '../components/PostTitle.vue'
import posts from 'virtual:blogbox/index'

const router = useRouter()
const { post, article } = useRoute().meta
const index = posts.findIndex(p => p.slug === post.slug)
const progress = ref(0)
const active = ref('')
const expanded = ref(false)
const prose = ref(null)
let headings = []
const timers = new Map()

function update() {
  const box = prose.value.getBoundingClientRect()
  progress.value = Math.max(0, Math.min(1, (96 - box.top) / Math.max(1, box.height - innerHeight + 150)))
  const heading = headings.findLast(el => el.getBoundingClientRect().top <= 120)
  active.value = (progress.value === 1 ? headings.at(-1) : heading ?? headings[0])?.id
}
function goBack() {
  if (/^\/(?:(archives|tags|search)\/)?([?#]|$)/.test(history.state?.back || '')) router.back()
  else router.push('/')
}
async function copy(event) {
  const button = event.target.closest('[data-copy]')
  if (!button) return
  clearTimeout(timers.get(button))
  try {
    await navigator.clipboard.writeText(button.closest('.snippet').querySelector('code').textContent)
    button.textContent = '已复制'
  } catch {
    button.textContent = '请手动复制'
  }
  timers.set(button, setTimeout(() => {
    button.textContent = '复制代码'
    timers.delete(button)
  }, 1800))
}
onMounted(() => {
  headings = [...prose.value.querySelectorAll('h2, h3')]
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})
onUnmounted(() => {
  timers.forEach(clearTimeout)
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <div class="progress" :style="{ transform: 'scaleX(' + progress + ')' }"></div>
  <div class="wrap reader">
    <div class="reading-head">
      <button class="back" @click="goBack"><ArrowLeft :size="16"/> 返回文章列表</button>
      <h1><PostTitle :title="post.title"/></h1>
      <div class="meta">
        <RouterLink :to="{path: '/', query: {category: post.category}}">{{ post.category }}</RouterLink>
        <time :datetime="post.date">{{ post.date }}</time>
        <span><Clock3 :size="14"/>&nbsp; {{ post.minutes }} 分钟</span>
        <RouterLink :to="{hash: '#comments'}" class="comment-link"><MessageSquare :size="14"/>&nbsp;评论</RouterLink>
      </div>
    </div>
    <aside v-if="article.toc.length" class="toc">
      <h2><ListTree :size="17"/>文章目录</h2>
      <button :aria-expanded="expanded" @click="expanded = !expanded">文章目录 <ChevronDown :size="17"/></button>
      <nav :class="{expanded}" aria-label="文章目录">
        <RouterLink v-for="entry in article.toc" :key="entry.id" :to="{hash:'#' + entry.id}" replace
          :class="[entry.level, { current: active === entry.id }]" @click="expanded = false">{{ entry.title }}</RouterLink>
      </nav>
    </aside>
    <div class="body-column">
      <article ref="prose" class="prose" @click="copy">
        <div v-html="article.html"></div>
        <template v-if="article.afterDemo">
          <PostDemo :cover="post.cover"/>
          <div v-html="article.afterDemo"></div>
        </template>
      </article>
      <div class="tags">
        <RouterLink v-for="tag in post.tags" :key="tag" :to="{path: '/tags/', query: {tag}}"># {{ tag }}</RouterLink>
      </div>
      <nav class="adjacent" aria-label="相邻文章">
        <RouterLink v-if="posts[index - 1]" :to="posts[index - 1].path"><small>← 上一篇</small>{{ posts[index - 1].title }}</RouterLink>
        <RouterLink v-if="posts[index + 1]" class="next" :to="posts[index + 1].path"><small>下一篇 →</small>{{ posts[index + 1].title }}</RouterLink>
      </nav>
      <ArticleComments :path="post.path"/>
    </div>
  </div>
</template>
