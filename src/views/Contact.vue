<script setup>
import { Mail, ArrowUpRight } from 'lucide-vue-next'
import GitHubIcon from '../components/icons/contact/GitHubIcon.vue'
import { email, emailHref, githubUser, githubHref } from '../data/contact.js'
</script>

<template>
  <section class="contact-grid" aria-label="联系方式">
    <article class="panel contact">
      <GitHubIcon color="currentColor" :size="54"/>
      <h2>GitHub</h2><p>@{{ githubUser }}</p>
      <a class="pill" :href="githubHref" target="_blank" rel="noopener noreferrer" aria-label="通过 GitHub 联系我">联系我 <ArrowUpRight :size="16"/></a>
    </article>
    <article class="panel contact">
      <Mail :size="54" :stroke-width="1.6"/>
      <h2>Email</h2><p>{{ email }}</p>
      <a class="pill" :href="emailHref" aria-label="通过邮箱联系我">联系我 <ArrowUpRight :size="16"/></a>
    </article>
  </section>
</template>
