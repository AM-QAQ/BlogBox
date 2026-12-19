<script setup>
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
  <section class="panel sheet">
    <h2>成长轨迹</h2>
    <div v-for="item in timelineItems" :key="item.title" class="milestone">
      <time>{{ item.period }}</time>
      <h3>{{ item.title }}</h3><p>{{ item.description }}</p>
      <div class="tags"><span v-for="tag in item.tags" :key="tag">{{ tag }}</span></div>
    </div>
    <h2>技术实践</h2>
    <div v-for="card in capabilityCards" :key="card.title" class="practice">
      <h3>{{ card.title }}</h3><p>{{ card.summary }}</p>
      <div class="tags"><span v-for="point in card.points" :key="point">{{ point }}</span></div>
    </div>
    <h2>项目回顾</h2>
    <div v-for="item in practiceItems" :key="item.title" class="practice">
      <h3>{{ item.title }}</h3><p>{{ item.description }}</p>
    </div>
  </section>
</template>
