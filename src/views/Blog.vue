<script setup>
import {defineAsyncComponent, ref} from "vue";
import ArrowsIcon from "@/components/icons/ArrowsIcon.vue";
import LazyReveal from "@/components/LazyReveal.vue";

import posts from "@/data/posts.json";

const PostsWindow = defineAsyncComponent(() => import("@/components/PostsWindow.vue"));
const isPostWindowOpen = ref(false);
const activePost = ref(null);

const openPostWindow = (post) => {
  activePost.value = post;
  isPostWindowOpen.value = true;
};

const closePostWindow = () => {
  isPostWindowOpen.value = false;
};
</script>

<template>
  <section class="blog-container">
    <header class="header-section">
      <h1 class="header-title">I think therefore I AM.</h1>
      <p class="header-subtitle">技术思考与学习记录</p>
    </header>

    <div class="blog-section">
      <div class="blog-grid">
        <LazyReveal v-for="(post, index) in posts" :key="post.id" :placeholder-height="180" :delay="index * 60">
          <div class="blog-card " role="button" tabindex="0"
               @click="openPostWindow(post)" @keydown.enter.prevent="openPostWindow(post)"
               @keydown.space.prevent="openPostWindow(post)">
          <div class="blog-header">
            <div class="blog-title">{{ post.title }}</div>
          </div>

          <div class="blog-content">
            <div class="blog-label-group">
              <div v-for="label in post.label || []" :key="`${post.id}-${label}`" class="blog-label">
                {{ label }}
              </div>
            </div>

            <div class="content-bottom">
              <p class="blog-date">{{ post.date }}</p>
              <a href="#" class="blog-link" @click.prevent.stop="openPostWindow(post)">
                进入浏览
                <ArrowsIcon color="var(--glass-text-color)"/>
              </a>

            </div>
          </div>
          </div>
        </LazyReveal>
      </div>
    </div>
    <PostsWindow v-if="activePost" :open="isPostWindowOpen" :post="activePost" @close="closePostWindow"/>
  </section>
</template>

<style scoped>
.blog-container {
  width: 100%;
  background: transparent;
  display: flex;
  flex-direction: column;
  color: var(--glass-text-color);
}

.header-section {
  background: transparent;
  /*
  color: #eef2f3;
  */

  padding: 8px 4px 4px;
}

.header-title {
  font-size: 3rem;
  margin: 0 0 24px;
  letter-spacing: 4px;
}

.header-subtitle {
  font-size: 1.5rem;
  margin: 0 0 48px;
  font-weight: 600;
}

.blog-section {
  background: transparent;
  margin: 0 0 128px;
  /*
  border: 1px solid red;
  */
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 40px;
}

.blog-card {
  gap: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 180px;
  padding: 24px 32px;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition), var(--interaction-lift-transition), backdrop-filter 0.6s ease;
}

.blog-card:hover {
  transform: scale(1.02);
  backdrop-filter: blur(6px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.blog-header {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.blog-title {
  font-size: 1.6rem;
  font-weight: bold;
}

.blog-date {
  font-size: 1.2rem;
  font-weight: 600;
  opacity: 0.8;

}

.blog-content {
  gap: 16px;
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.blog-label-group {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.blog-label {
  font-size: 1rem;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: var(--glass-border-radius);
  background: rgba(255, 255, 255, 0.12);
  border: var(--glass-component-border);
  white-space: nowrap;
}

.content-bottom {
  width: calc(50% + 50px);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

/* 链接默认状态：透明下划线，颜色继承 */
.blog-link {
  white-space: nowrap;
  gap: 5px;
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
.blog-link:hover {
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

  .blog-grid {
    gap: 14px;
  }

  .blog-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .blog-title {
    font-size: 1.4rem;
  }

  .blog-content {
    flex-direction: column;
    gap: 16px;
  }

  .content-bottom {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .header-title {
    font-size: 2rem;
  }

  .blog-title {
    font-size: 1.2rem;
  }

  .blog-date {
    font-size: 1rem;
  }
}
</style>
