<script setup>
import { Mail, ArrowUpRight, Tags } from 'lucide-vue-next'
import GitHubIcon from './icons/contact/GitHubIcon.vue'
import { emailHref, githubHref } from '../data/contact.js'
import posts from 'virtual:blogbox/index'
const tags = [...new Set(posts.flatMap(p => p.tags))]
</script>

<template>
  <aside class="profile">
    <div class="panel person">
      <RouterLink to="/about/" aria-label="关于 AM"><img class="avatar" src="/images/avatar.png" width="88" height="88" alt="AM"></RouterLink>
      <h2>AM</h2>
      <p>全栈开发者</p>
      <div class="social">
        <a class="round" :href="githubHref" aria-label="GitHub" target="_blank" rel="noopener noreferrer"><GitHubIcon color="currentColor" :size="21"/></a>
        <a class="round" :href="emailHref" aria-label="发送邮件"><Mail :size="19"/></a>
      </div>
      <RouterLink v-if="$route.meta.section !== '/contact/'" class="pill" to="/contact/">联系我 <ArrowUpRight :size="16"/></RouterLink>
    </div>
    <section v-if="$route.path === '/'" class="panel tag-box">
      <h3><Tags :size="17"/>文章标签</h3>
      <div class="tags">
        <RouterLink v-for="tag in tags" :key="tag" :to="{ path: '/', query: $route.query.tag === tag ? {} : { tag } }"
          :class="{ chosen: $route.query.tag === tag }">{{ tag }}</RouterLink>
      </div>
    </section>
  </aside>
</template>
