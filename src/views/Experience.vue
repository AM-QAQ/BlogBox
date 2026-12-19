<script setup>
import Bottom from "@/components/fixed/Bottom.vue";
import LazyReveal from "@/components/LazyReveal.vue";

const timelineItems = [
  {
    period: "2024 - 2025",
    title: "前后端基础构建",
    tags: ["Vue 3", "Spring Boot", "FastAPI"],
    description: "围绕个人项目完成页面搭建、接口联调和基础服务拆分，逐步建立从界面到后端的完整开发链路。"
  },
  {
    period: "2025",
    title: "AI 应用与对话系统实践",
    tags: ["LLM", "Agent", "SSE"],
    description: "尝试把大模型能力接入真实业务流程，关注上下文管理、流式输出、前后端职责边界和交互体验。"
  },
  {
    period: "2025 - 2026",
    title: "项目工程化与上线体验",
    tags: ["Vite", "Netlify", "性能优化"],
    description: "在站点迭代中处理主题切换、路由过渡、构建部署和生产环境资源路径等问题，形成更稳定的交付习惯。"
  }
];

const capabilityCards = [
  {
    title: "前端体验实现",
    summary: "使用 Vue 3 组织页面、组件和交互状态，关注响应式布局、动效节奏和主题切换体验。",
    points: ["Composition API", "组件拆分", "视觉还原"]
  },
  {
    title: "后端接口设计",
    summary: "以 RESTful 接口和分层结构为默认方案，处理业务状态、数据读写和服务间职责边界。",
    points: ["Spring Boot", "FastAPI", "JSON API"]
  },
  {
    title: "AI 应用集成",
    summary: "把 LLM 能力放进具体产品流程，重视上下文控制、流式反馈和用户可感知的响应质量。",
    points: ["LLM", "Agent", "Prompt"]
  },
  {
    title: "工程交付意识",
    summary: "从本地构建、路由兼容、资源路径到部署验证，尽量用真实运行结果闭环每次修改。",
    points: ["Build", "Deploy", "Debug"]
  }
];

const practiceItems = [
  {
    title: "个人站点搭建",
    description: "完成从页面结构、组件复用到基础交互的个人主页搭建，让项目、博客和联系方式有稳定的展示入口。"
  },
  {
    title: "全栈项目串联",
    description: "围绕 ChatBox 类项目实践 Vue、Spring Boot、FastAPI 的协作方式，形成前端页面、接口服务和 AI 能力接入的完整链路。"
  },
  {
    title: "上线交付闭环",
    description: "把构建、部署、线上路由和资源加载纳入交付流程，积累从本地开发到线上访问的完整项目经验。"
  }
];
</script>

<template>
  <section class="experience-container">
    <header class="header-section">
      <h1 class="header-title">My journey in technology.</h1>
      <p class="header-subtitle">记录我的成长轨迹</p>
    </header>

    <div class="journey-section">
      <div class="timeline-list">
        <LazyReveal
          v-for="(item, index) in timelineItems"
          :key="item.title"
          :placeholder-height="210"
          :delay="index * 80"
        >
          <article class="timeline-item">
            <div class="timeline-marker" aria-hidden="true"></div>
            <div class="timeline-card">
              <p class="timeline-period">{{ item.period }}</p>
              <h3>{{ item.title }}</h3>
              <div class="tag-list">
                <span v-for="tag in item.tags" :key="`${item.title}-${tag}`" class="tag-item">{{ tag }}</span>
              </div>
              <p class="timeline-description">{{ item.description }}</p>
            </div>
          </article>
        </LazyReveal>
      </div>
    </div>

    <div class="capability-section">
      <div class="section-heading section-heading--center">
        <h2>——— 能力沉淀 ———</h2>
      </div>

      <div class="capability-grid">
        <LazyReveal
          v-for="(card, index) in capabilityCards"
          :key="card.title"
          :placeholder-height="260"
          :delay="index * 60"
        >
          <article class="capability-card">
            <h3>{{ card.title }}</h3>
            <p>{{ card.summary }}</p>
            <div class="point-list">
              <span v-for="point in card.points" :key="`${card.title}-${point}`">{{ point }}</span>
            </div>
          </article>
        </LazyReveal>
      </div>
    </div>

    <div class="review-section">
      <div class="section-heading section-heading--center">
        <h2>——— 实践成果 ———</h2>
      </div>

      <div class="review-list">
        <LazyReveal
          v-for="(item, index) in practiceItems"
          :key="item.title"
          :placeholder-height="150"
          :delay="index * 70"
        >
          <article class="review-card">
            <div class="review-index">{{ String(index + 1).padStart(2, "0") }}</div>
            <div class="review-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </article>
        </LazyReveal>
      </div>
    </div>

    <Bottom />
  </section>
</template>

<style scoped>
.experience-container {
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
  letter-spacing: 1px;
}

.header-subtitle {
  font-size: 1.5rem;
  margin: 0 0 48px;
  font-weight: 600;
}

.journey-section,
.capability-section,
.review-section {
  background: transparent;
  margin: 0 0 128px;
}

.section-heading {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0 0 32px;
}

.section-heading--center {
  align-items: center;
  text-align: center;
}

.section-heading h2 {
  margin: 0;
  font-size: 2rem;
  font-weight: 800;
}

.timeline-list {
  position: relative;
  display: grid;
  gap: 22px;
  padding-left: 34px;
}

.timeline-list::before {
  content: "";
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 10px;
  width: 2px;
  border-radius: 999px;
  background: linear-gradient(
    180deg,
    rgba(125, 211, 252, 0.85),
    rgba(255, 255, 255, 0.3),
    rgba(248, 113, 113, 0.7)
  );
}

.timeline-item {
  position: relative;
}

.timeline-marker {
  position: absolute;
  top: 34px;
  left: -34px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--glass-bg-color);
  border: 5px solid rgba(125, 211, 252, 0.9);
  box-shadow: 0 0 0 6px rgba(125, 211, 252, 0.14);
  z-index: 2;
}

.timeline-card,
.capability-card,
.review-card {
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition), var(--interaction-lift-transition), backdrop-filter 0.6s ease;
}

.timeline-card {
  min-height: 210px;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.timeline-card:hover,
.capability-card:hover,
.review-card:hover {
  transform: translateY(-8px);
  border-color: var(--glass-card-hover-border-color);
  box-shadow: var(--glass-card-hover-shadow);
  backdrop-filter: blur(6px);
}

.timeline-period {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 800;
  letter-spacing: 1px;
  color: #7dd3fc;
}

.timeline-card h3,
.capability-card h3,
.review-card h3 {
  margin: 0;
  font-size: 1.45rem;
  line-height: 1.35;
}

.tag-list,
.point-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag-item,
.point-list span {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 4px 12px;
  border-radius: var(--glass-border-radius);
  background: rgba(255, 255, 255, 0.12);
  border: var(--glass-component-border);
  font-size: 0.92rem;
  font-weight: 700;
  white-space: nowrap;
}

.timeline-description,
.capability-card p,
.review-card p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.8;
  font-weight: 500;
  opacity: 0.82;
}

.capability-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.capability-card {
  min-height: 300px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  overflow: hidden;
  position: relative;
}

.review-list {
  display: grid;
  gap: 18px;
}

.review-card {
  min-height: 150px;
  padding: 26px 30px;
  display: grid;
  grid-template-columns: 86px 1fr;
  gap: 24px;
  align-items: center;
}

.review-index {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
  color: #fca5a5;
  opacity: 0.9;
}

.review-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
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

  .journey-section,
  .capability-section,
  .review-section {
    margin-bottom: 40px;
  }

  .section-heading,
  .section-heading--center {
    align-items: flex-start;
    text-align: left;
    margin-bottom: 22px;
  }

  .section-heading h2 {
    font-size: 1.5rem;
  }

  .timeline-list {
    gap: 14px;
    padding-left: 28px;
  }

  .timeline-list::before {
    left: 8px;
  }

  .timeline-marker {
    top: 28px;
    left: -28px;
    width: 18px;
    height: 18px;
    border-width: 4px;
  }

  .timeline-card {
    min-height: auto;
    padding: 22px 18px;
  }

  .capability-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .capability-card {
    min-height: auto;
    padding: 22px 18px;
  }

  .timeline-card h3,
  .capability-card h3,
  .review-card h3 {
    font-size: 1.25rem;
  }

  .review-list {
    gap: 14px;
  }

  .review-card {
    min-height: auto;
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 22px 18px;
  }

  .review-index {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 2rem;
  }

  .tag-item,
  .point-list span {
    font-size: 0.82rem;
    min-height: 28px;
  }

  .timeline-description,
  .capability-card p,
  .review-card p {
    font-size: 0.95rem;
  }
}
</style>
