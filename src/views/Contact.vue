<script setup>

import GitHubIcon from "@/components/icons/contact/GitHubIcon.vue";
import Bottom from "@/components/fixed/Bottom.vue";
import LinkButton from "@/components/LinkButton.vue";
import EmailIcon from "@/components/icons/contact/EmailIcon.vue";
import LazyReveal from "@/components/LazyReveal.vue";
import { email, emailHref, githubUser, githubHref } from '@/data/contact.js';
</script>

<template>
  <section class="contact-container">
    <header class="header-section">
      <h1 class="header-title">Let's get in touch.</h1>
      <p class="header-subtitle">欢迎与我交流或合作</p>
    </header>
    <div class="contact-section">
      <div class="contact-grid">
        <LazyReveal :placeholder-height="240">
          <div class="contact-card">
            <GitHubIcon size="100" color="var(--glass-text-color)"/>
            <div class="card-title">GitHub</div>
            <a :href="githubHref" target="_blank" rel="noopener noreferrer">
              <LinkButton title="AMtttt" :text="'@' + githubUser" color="#24292f"/>
            </a>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240" :delay="80">
          <div class="contact-card">
            <EmailIcon size="100" color="var(--glass-text-color)"/>
            <div class="card-title">Email</div>
            <a :href="emailHref">
              <LinkButton title="keila" :text="email" color="#ea4335"/>
            </a>
          </div>
        </LazyReveal>
      </div>
    </div>

    <Bottom/>
  </section>
</template>

<style scoped>
.contact-container {
  width: 100%;
  background: transparent;
  display: flex;
  flex-direction: column;
  color: var(--glass-text-color);
}

.header-section {
  background: transparent;
  padding: 8px 4px 4px;
}

.header-title {
  font-size: 3rem;
  margin: 0 0 24px;
  letter-spacing: 6px;
}

.header-subtitle {
  font-size: 1.5rem;
  margin: 0 0 48px;
  font-weight: 600;
}

.contact-section {
  background: transparent;
  margin: 0 0 128px;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

.contact-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
  min-height: 240px;
  padding: 32px;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition);
}

.contact-card a { color: inherit; text-decoration: none; }

.contact-card > svg {
  width: 100%;
  transition: fill 0.3s ease;
}

.card-title {
  font-size: 1.5rem;
  font-weight: bold;
  text-align: center;
}

@media (max-width: 800px) {
  .header-title {
    font-size: 2.5rem;
    letter-spacing: 2px;
    margin-bottom: 14px;
  }

  .header-subtitle {
    font-size: 1.2rem;
    margin-bottom: 28px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 2rem;
  }
}
</style>
