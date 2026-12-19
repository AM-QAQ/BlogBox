<script setup>
import { MessagesSquare } from 'lucide-vue-next'
</script>
<template>
  <section class="contact-grid projects" aria-label="项目展示">
    <article class="panel">
      <img src="/images/echochain.webp" alt="声链官网首页">
      <h2>声链智能科技官网</h2><p>Vue 3</p>
    </article>
    <article class="panel">
      <div class="chat-cover"><MessagesSquare :size="56" :stroke-width="1.4"/>ChatBox</div>
      <h2>ChatBox 智能对话网站</h2><p>Vue · Spring Boot · FastAPI</p>
    </article>
  </section>
</template>
