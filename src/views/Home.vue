<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search, X } from 'lucide-vue-next'
import posts from 'virtual:blogbox/index'
import { categories, tags, wordCount } from '../data/catalog.js'
import PostCover from '../components/PostCover.vue'
import PostTitle from '../components/PostTitle.vue'

const route = useRoute()
const router = useRouter()
const field = ref(null)
const query = computed(() => String(route.query.q || ''))
const category = computed(() => categories.has(route.query.category) ? route.query.category : '')
const tag = computed(() => tags.has(route.query.tag) ? route.query.tag : '')
const results = computed(() => {
  const search = query.value.toLowerCase().trim()
  return posts.filter(p => (!category.value || p.category === category.value)
    && (!tag.value || p.tags.includes(tag.value))
    && [p.title, p.summary, p.category, ...p.tags].join(' ').toLowerCase().includes(search))
})
function filter(values) {
  router.replace({ query: { ...route.query, ...values } })
}

onMounted(() => {
  if (route.path === '/search/' && !query.value) field.value?.focus({ preventScroll: true })
})
</script>

<template>
  <section class="feed" aria-label="博客文章">
    <label v-if="route.path === '/search/' || query || category || (tag && route.path !== '/tags/')" class="search">
      <Search :size="18"/>
      <input ref="field" type="search" placeholder="搜索标题、摘要或标签" aria-label="搜索文章或标签" :value="query"
        @input="filter({ q: $event.target.value || undefined })">
    </label>
    <div v-if="route.path === '/tags/'" class="tags">
      <RouterLink v-for="[name, count] in tags" :key="name" :to="{query: {...route.query, tag: tag === name ? undefined : name}}"
        :class="{chosen: tag === name}">{{ name }} <small>{{ count }}</small></RouterLink>
    </div>
    <div class="filter" v-if="query || category || tag || route.path !== '/'">
      <button v-if="category" @click="filter({category: undefined})">{{ category }} <X :size="14"/></button>
      <button v-if="tag && route.path !== '/tags/'" @click="filter({tag: undefined})">{{ tag }} <X :size="14"/></button>
      <span aria-live="polite">{{ results.length }} 篇文章</span>
    </div>
    <article v-for="post in results" :key="post.slug" class="entry">
      <div class="meta">
        <RouterLink :to="{ path: '/', query: { category: post.category } }">{{ post.category }}</RouterLink>
        <time :datetime="post.date">{{ post.date }}</time>
        <span>约 {{ wordCount(post.words).join(' ') }}</span>
      </div>
      <h2><RouterLink :to="post.path"><PostTitle :title="post.title"/></RouterLink></h2>
      <RouterLink v-if="post.cover" class="cover" :to="post.path" :aria-label="post.title" tabindex="-1">
        <PostCover :cover="post.cover"/>
      </RouterLink>
      <p>{{ post.summary }}</p>
    </article>
    <div v-if="!results.length" class="empty">
      <p>没有找到匹配的文章</p>
      <button class="pill" @click="router.replace({ query: {} })">清除筛选</button>
    </div>
  </section>
</template>
