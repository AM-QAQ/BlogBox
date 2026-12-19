<script setup>
import posts from 'virtual:blogbox/index'

const timeline = [
  ['2025 — 2026', '从个人主页到 BlogBox', '我把原先藏在弹窗里的文章拆成独立页面，用 Vite 预渲染正文。这个博客也成了我的前端试验场，从滚动冲突、光标错位到主题切换，遇到的问题都顺手记了下来。', 4],
  ['2025', '让 ChatBox 一条条地显示回复', '做 ChatBox 时，我用 Vue 写对话界面，接入大语言模型，处理上下文和流式输出。在排查 SSE 推送问题时，我还用两个终端模拟订阅和发送，对照线程日志追踪同一条消息。', 2],
  ['2024 — 2025', '把页面和接口接起来', '从写 Vue 组件开始，逐步用 Spring Boot 和 FastAPI 拆分服务、设计接口，自己跑完从页面输入、接口调用到数据读写的过程。'],
].map(([period, title, description, id]) => ({ period, title, description, related: posts.find(p => p.id === id) }))
</script>

<template>
  <section v-for="item in timeline" :key="item.period" class="milestone">
    <span>{{ item.period }}</span>
    <h2>{{ item.title }}</h2>
    <p>{{ item.description }}</p>
    <RouterLink v-if="item.related" :to="item.related.path">{{ item.related.title }} →</RouterLink>
  </section>
</template>
