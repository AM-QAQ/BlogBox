<script setup>
import VueIcon from "@/components/icons/VueIcon.vue";
import SpringIcon from "@/components/icons/SpringIcon.vue";
import OpenAIIcon from "@/components/icons/OpenAIIcon.vue";
import FrontEndIcon from "@/components/icons/skill/FrontEndIcon.vue";
import BackEndIcon from "@/components/icons/skill/BackEndIcon.vue";
import SQLIcon from "@/components/icons/skill/SQLIcon.vue";
import OtherIcon from "@/components/icons/skill/OtherIcon.vue";
import ArrowsIcon from "@/components/icons/ArrowsIcon.vue";
import Bottom from "@/components/fixed/Bottom.vue";
import LazyReveal from "@/components/LazyReveal.vue";
</script>

<template>
  <section class="home-container">
    <header class="header-section">
      <h1 class="header-title">Hello, I'm AM.</h1>
      <p class="header-subtitle">全栈开发者</p>
    </header>

    <div class="introduction-section">
      <div class="introduction-grid">
        <LazyReveal :placeholder-height="240">
          <div class="introduction-card">
            <VueIcon size="48"/>
          <div class="introduction-content">
            <p>Vue</p>
            <p> 前端开发</p>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240" :delay="80">
          <div class="introduction-card">
            <SpringIcon size="48"/>
          <div class="introduction-content">
            <p>SpringBoot</p>
            <p>FastAPI</p>
            <p>后端开发</p>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240" :delay="160">
          <div class="introduction-card">
            <OpenAIIcon size="48" color="var(--glass-text-color)"/>
          <div class="introduction-content">
            <p>AI Agent</p>
            <p>LLM 应用</p>
          </div>
          </div>
        </LazyReveal>
      </div>
    </div>

    <div class="skill-section">
      <h2 class="skill-title">——— 技术栈 ———</h2>
      <div class="skill-grid">
        <LazyReveal :placeholder-height="240">
          <div class="skill-card skill-card--frontend">
            <FrontEndIcon class="skill-card-icon" size="48" color="currentColor"/>

          <div class="skill-card-title">前端</div>
          <div class="skill-content">
            <p>HTML/CSS</p>
            <p>JavaScript</p>
            <p>Vue3</p>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240" :delay="80">
          <div class="skill-card skill-card--backend">
            <BackEndIcon class="skill-card-icon" size="48" color="currentColor"/>
          <div class="skill-card-title">后端</div>
          <div class="skill-content">
            <p>Java</p>
            <p>Python</p>
            <p>FastAPI</p>
            <p>SpringBoot</p>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240">
          <div class="skill-card skill-card--database">
            <SQLIcon class="skill-card-icon" size="48" color="currentColor"/>
          <div class="skill-card-title">数据库</div>
          <div class="skill-content">
            <p>MySQL</p>
            <p>Redis</p>
            <p>MongoDB</p>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="240" :delay="80">
          <div class="skill-card skill-card--other">
            <OtherIcon class="skill-card-icon" size="48" color="currentColor"/>
          <div class="skill-card-title">其他</div>
          <div class="skill-content">
            <p>Git</p>
            <p>Linux</p>
            <p>Nginx</p>
            <p>Docker</p>
          </div>
          </div>
        </LazyReveal>
      </div>
    </div>

    <div class="case-section">
      <div class="case-title">—— 近期案例 ——</div>
      <div class="case-grid">
        <LazyReveal :placeholder-height="340">
          <div class="case-card">
          <div class="case-icon">
            <img src="../assets/images/echochain.webp" alt="声链科技官网">
          </div>

          <div class="case-content">
            <h2>声链科技官网</h2>
            <p class="case-desc">xxxxxxxxxxxxxxxxxxxxxxxxx</p>
            <a href="#" class="case-link">
              进入浏览
              <ArrowsIcon color="var(--glass-text-color)"/>
            </a>
          </div>
          </div>
        </LazyReveal>
        <LazyReveal :placeholder-height="340" :delay="100">
          <div class="case-card">
          <div class="case-icon">
            <img src="../assets/images/echochain.webp" alt="chatbox智能对话">
          </div>

          <div class="case-content">
            <h2>ChatBox</h2>
            <p class="case-desc">xxxxxxxxxxxxxxxxxxxxxxxxx</p>
            <a href="#" class="case-link">
              进入浏览
              <ArrowsIcon color="var(--glass-text-color)"/>
            </a>
          </div>
          </div>
        </LazyReveal>
      </div>
    </div>

    <Bottom/>
  </section>
</template>

<style scoped>
.home-container {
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

.introduction-section {
  background: transparent;
  margin: 0 0 128px;
}

.introduction-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.introduction-card {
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
  transition: var(--theme-surface-transition), var(--interaction-lift-transition), backdrop-filter 0.6s ease;
}

.introduction-card:hover {
  transform: translateY(-16px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(6px);
}

.introduction-content {
  font-size: 1.2rem;
  text-align: center;
  line-height: 1.5;
  font-weight: 500;
}

.skill-section {
  background: transparent;
  margin: 0 0 128px;
}

.skill-title {
  font-size: 2rem;
  margin: 0 auto 48px;
  font-weight: bold;
  text-align: center;
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.skill-card {
  --skill-icon-hover-color: var(--glass-text-color);

  display: flex;
  flex-direction: column;
  gap: 15px;
  min-height: 240px;
  padding: 32px;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition), var(--interaction-lift-transition);
}

.skill-card--frontend {
  --skill-icon-hover-color: #22C55E;
}

.skill-card--backend {
  --skill-icon-hover-color: #3B82F6;
}

.skill-card--database {
  --skill-icon-hover-color: #E68F00;
}

.skill-card--other {
  --skill-icon-hover-color: #E8541F;
}

.skill-card:hover {
  transform: translateY(-16px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.skill-card-icon {
  color: var(--glass-text-color);
  transition: color 0.3s ease;
}

.skill-card:hover .skill-card-icon {
  color: var(--skill-icon-hover-color);
}

.skill-card-title {
  font-size: 1.5rem;
  font-weight: bold;
}

.skill-content {
  line-height: 1.5;
  font-weight: 500;
  opacity: 0.8;
}

.case-section {
  background: transparent;
  margin: 0 0 64px;
  /*
  border: 1px solid red;
  */
}

.case-title {
  font-size: 2rem;
  margin: 0 auto 48px;
  font-weight: bold;
  text-align: center;
}

.case-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  /*
  border: 1px solid orange;
  */
}

.case-card {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-height: 240px;
  overflow: hidden;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition);
}

.case-icon {
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.case-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.case-icon img:hover {
  transform: scale(1.4);
}

.case-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  padding: 0 24px 32px 24px;
  line-height: 1.5;
  font-weight: 500;
  opacity: 0.8;
}

/* 链接默认状态：透明下划线，颜色继承 */
.case-link {
  gap: 5px;
  margin: 25px 0 0 0;
  text-decoration: none;
  color: var(--glass-text-color);
  position: relative;
  padding-bottom: 2px;
  display: inline-flex;
  align-items: center;
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: no-repeat;
  background-position: left bottom;
  background-size: 0 2px;
  transition: color 0.4s cubic-bezier(0.4, 0, 0.2, 1), background-size 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 悬停时高亮 + 下划线滑入 */
.case-link:hover {
  color: var(--glass-text-color);
  background-size: 100% 2px;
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

  .introduction-section,
  .skill-section,
  .case-section {
    margin-bottom: 40px;
    padding-bottom: 0;
  }

  .introduction-grid,
  .skill-grid,
  .case-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .introduction-card,
  .skill-card,
  .case-card {
    min-height: auto;
  }

  .introduction-card,
  .skill-card {
    padding: 22px 18px;
    gap: 14px;
  }

  .introduction-card:hover,
  .skill-card:hover {
    transform: translateY(-8px);
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 2rem;
  }

  .skill-title,
  .case-title {
    font-size: 1.5rem;
    margin-bottom: 22px;
  }

  .introduction-content {
    font-size: 1rem;
  }
}
</style>
