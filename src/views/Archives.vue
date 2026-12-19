<script setup>
import posts from 'virtual:blogbox/index'
import { categories } from '../data/catalog.js'
const years = new Map()
for (const post of posts) {
  const year = post.date.slice(0, 4)
  if (!years.has(year)) years.set(year, [])
  years.get(year).push(post)
}
</script>

<template>
  <div id="categories" class="tags">
    <RouterLink v-for="[name, count] in categories" :key="name" :to="{ path: '/', query: { category: name } }">
      {{ name }} <small>{{ count }}</small>
    </RouterLink>
  </div>
  <section v-for="[year, entries] in years" :key="year" class="year">
    <h2>{{ year }}</h2>
    <RouterLink v-for="post in entries" :key="post.slug" :to="post.path">
      <time :datetime="post.date">{{ post.date.slice(5) }}</time>{{ post.title }}
    </RouterLink>
  </section>
</template>
