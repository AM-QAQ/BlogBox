<script setup>

import Bottom from "@/components/fixed/Bottom.vue";
import LazyReveal from "@/components/LazyReveal.vue";

const projects = [
  { title: '声链智能科技官网', stack: 'Vue 3' },
  { title: 'ChatBox 智能对话网站', stack: 'Vue + Spring Boot + FastAPI' },
];
</script>

<template>
  <section class="project-container">
    <header class="header-section">
      <h1 class="header-title">Turning ideas into code.</h1>
      <p class="header-subtitle">用代码构建无限可能</p>
    </header>

    <div class="project-section">
      <div class="project-grid">
        <LazyReveal v-for="(project, index) in projects" :key="project.title"
                    :placeholder-height="220" :delay="index * 60">
          <article class="project-card">
            <div class="project-icon">
              <img src="../assets/images/echochain.webp" alt="">
              <div class="project-banner">
                <h3 class="banner-title">{{ project.title }}</h3>
                <p class="banner-desc">{{ project.stack }}</p>
              </div>
            </div>
          </article>
        </LazyReveal>
      </div>
    </div>
    <Bottom/>
  </section>
</template>

<style scoped>
.project-container {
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
  letter-spacing: 2px;
}

.header-subtitle {
  font-size: 1.5rem;
  margin: 0 0 48px;
  font-weight: 600;
}

.project-section {
  background: transparent;
  margin: 0 0 128px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.project-card {
  max-height: 220px;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition);
}

.project-icon {
  position: relative;
  width: 100%;
  height: 100%;
}

.project-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.33, 1, 0.68, 1);
  transform: scale(1.2);
}

.project-icon img:hover {
  transform: scale(1.0);
}

.project-banner {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 16px;
  text-align: center;

  background: var(--glass-component-bg);
  backdrop-filter: blur(5px);
  border-top: 1px solid rgba(255, 255, 255, 0.3);

  transform: translateY(100%);
  transition: var(--theme-surface-transition), transform 0.4s ease-out;
}

.project-card:hover .project-icon img {
  transform: scale(1.0);
}

.project-card:hover .project-banner {
  transform: translateY(0);
}

.banner-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0 0 5px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.banner-desc {
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.9;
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

  .project-grid {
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
