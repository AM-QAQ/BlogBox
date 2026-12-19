<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search, ArrowUpRight, Clock3, X } from 'lucide-vue-next'
import posts from 'virtual:blogbox/index'

const route = useRoute()
const router = useRouter()
const categories = [...new Set(posts.map(p => p.category))]
const tags = [...new Set(posts.flatMap(p => p.tags))]
const query = computed(() => String(route.query.q || ''))
const category = computed(() => categories.includes(route.query.category) ? route.query.category : '')
const tag = computed(() => tags.includes(route.query.tag) ? route.query.tag : '')
const results = computed(() => {
  const search = query.value.toLowerCase().trim()
  return posts.filter(p => (!category.value || p.category === category.value)
    && (!tag.value || p.tags.includes(tag.value))
    && [p.title, p.summary, p.category, ...p.tags].join(' ').toLowerCase().includes(search))
})
function filter(values) {
  router.replace({ path: '/', query: { ...route.query, ...values } })
}
</script>

<template>
  <section class="panel feed" aria-label="博客文章">
    <div class="feed-top">
      <h2>最新文章 <small aria-live="polite">{{ results.length }}</small></h2>
      <label class="search">
        <Search :size="17"/>
        <input type="search" placeholder="搜索文章或标签" aria-label="搜索文章或标签" :value="query"
          @input="filter({ q: $event.target.value || undefined })">
      </label>
    </div>
    <div class="filter">
      <button v-for="item in ['', ...categories]" :key="item" :aria-pressed="item === category"
        @click="filter({ category: item || undefined, tag: undefined })">{{ item || '全部' }}</button>
      <button v-if="tag" class="current-tag" @click="filter({ tag: undefined })">{{ tag }} <X :size="14"/></button>
    </div>
    <article v-for="post in results" :key="post.slug" class="entry">
      <div class="meta"><span class="category">{{ post.category }}</span><time>{{ post.date }}</time>
        <span><Clock3 :size="14"/> {{ post.minutes }} 分钟</span>
      </div>
      <h3><RouterLink :to="post.path"><span>{{ post.title }}</span><ArrowUpRight :size="21"/></RouterLink></h3>
      <p>{{ post.summary }}</p>
      <div class="by-tags">
        <button v-for="label in post.tags" :key="label" @click="filter({tag: label})"># {{ label }}</button>
      </div>
    </article>
    <div v-if="!results.length" class="empty">
      <p>没有找到匹配的文章</p>
      <button class="pill" @click="router.replace('/')">清除筛选</button>
    </div>
  </section>
</template>
