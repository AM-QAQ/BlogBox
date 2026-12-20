<script setup>
import { ArrowUpRight, CodeXml, Database, Mail, Server, Terminal } from 'lucide-vue-next'
import GitHubIcon from '../components/icons/contact/GitHubIcon.vue'
import { email, emailHref, githubUser, githubHref } from '../data/contact.js'

const skills = [
  [CodeXml, '前端开发', 'HTML / CSS · JavaScript · Vue 3'],
  [Server, '后端开发', 'Java · Spring Boot · Python · FastAPI'],
  [Database, '数据库', 'MySQL · Redis · MongoDB'],
  [Terminal, '开发工具', 'Git · Linux · Nginx · Docker'],
]
</script>

<template>
  <section class="panel sheet">
    <div class="intro"><img src="../assets/images/avatar.webp" class="avatar" width="72" height="72" alt=""><h2>你好，我是 AM。</h2></div>
    <p>我是一名全栈开发者，平时用 Vue 做前端，用 Spring Boot 和 FastAPI 写后端，也在探索 AI Agent 和大语言模型的应用。</p>
    <p>BlogBox 记录我在项目里遇到的问题、排查过程和解决方法。</p>
    <address id="contact" aria-label="联系方式">
      <a :href="githubHref" target="_blank" rel="noopener noreferrer">
        <GitHubIcon color="currentColor" :size="23" aria-hidden="true"/>
        <span><small>GitHub</small>@{{ githubUser }}</span>
        <ArrowUpRight :size="16"/>
      </a>
      <a :href="emailHref">
        <Mail :size="20"/>
        <span><small>邮箱</small>{{ email }}</span>
        <ArrowUpRight :size="16"/>
      </a>
    </address>
    <h2>技术栈</h2>
    <div v-for="[icon, title, stack] in skills" :key="title" class="skill">
      <component :is="icon" :size="20"/><strong>{{ title }}</strong><span>{{ stack }}</span>
    </div>
  </section>
</template>
