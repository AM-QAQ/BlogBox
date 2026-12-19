<script setup>
import { ArrowUpRight, Rss } from 'lucide-vue-next'
import { githubHref } from '../data/contact.js'
import { categories, tags, words, wordCount } from '../data/catalog.js'
import posts from 'virtual:blogbox/index'

const [total, unit] = wordCount(words)
</script>

<template>
  <aside class="profile" aria-label="博客信息">
    <div class="panel person">
      <RouterLink to="/about/" class="author" aria-label="关于 AM">
        <img class="avatar" src="/images/avatar.png" width="50" height="50" alt="">
        <div><strong>AM</strong><p>写代码，也记录踩过的坑。</p></div>
      </RouterLink>
      <div class="stats">
        <RouterLink to="/archives/"><strong>{{ posts.length }}</strong>文章</RouterLink>
        <RouterLink to="/archives/#categories"><strong>{{ categories.size }}</strong>分类</RouterLink>
        <RouterLink to="/tags/"><strong>{{ tags.size }}</strong>标签</RouterLink>
        <span><strong>{{ total }}</strong>{{ unit }}</span>
      </div>
      <a class="pill" href="/atom.xml" title="订阅 Atom 源">订阅 RSS <Rss :size="15"/></a>
      <a class="pill secondary" :href="githubHref" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight :size="15"/></a>
    </div>
    <section class="recent">
      <h2>最近文章</h2>
      <RouterLink v-for="post in posts.slice(0, 4)" :key="post.slug" :to="post.path">
        {{ post.title }}<time :datetime="post.date">{{ post.date }}</time>
      </RouterLink>
    </section>
    <section class="categories">
      <h2>分类</h2>
      <RouterLink v-for="[name, count] in categories" :key="name" :to="{ path: '/', query: {category: name} }"
        :class="{ chosen: name === $route.query.category }">{{ name }}<span>{{ count }}</span></RouterLink>
    </section>
  </aside>
</template>
