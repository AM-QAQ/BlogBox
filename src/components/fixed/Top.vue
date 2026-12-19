<script setup>
import { computed } from 'vue';
import { useUserStore } from '../../utils/store.js';
import DarkIcon from '../icons/theme/DarkIcon.vue';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import LightIcon from '../icons/theme/LightIcon.vue';
import logoDark from '@/assets/images/logo-dark.png';
import logoLight from '@/assets/images/logo-light.png';
import Sidebar from "@/components/Sidebar.vue";
import SidebarButton from "@/components/fixed/SidebarButton.vue";

const userStore = useUserStore();
const isDark = computed(() => userStore.theme === 'dark');
const isSidebarOpen = ref(false);
const route = useRoute();
const router = useRouter();

const toggleTheme = () => {
  userStore.toggleTheme();
};

// 模拟选项数据
const navOptions = [
  { name: '主页', link: '/' },
  { name: '项目', link: '/project' },
  { name: '经验', link: '/experience' },
  { name: '博客', link: '/blog' },
  { name: '联系', link: '/contact' },
];

const closeSidebar = () => {
  isSidebarOpen.value = false;
};

const isNavActive = (link) => {
  return route.path === link;
};

const toHome = () => {
  router.push('/');
}

</script>

<template>
  <div class="top-container glass-panel">
    <Sidebar v-model="isSidebarOpen" :nav-options="navOptions" @navigate="closeSidebar" />

    <!-- 左侧 Logo -->
    <div class="left-section">
      <button class="logo-wrapper" type="button" aria-label="返回首页" @click="toHome">
        <img :src="isDark ? logoDark : logoLight" alt="" />
        <span class="logo-text">个人网站</span>
      </button>
    </div>

    <!-- 中间 选项 -->
    <nav class="center-section">
      <ul class="nav-list">
        <li v-for="(item, index) in navOptions" :key="index">
          <RouterLink :to="item.link" class="nav-link" :class="{ 'nav-link--active': isNavActive(item.link) }">
            {{ item.name }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- 右侧 按钮集合 -->
    <div class="right-section">
      <button class="theme-toggle-btn" @click="toggleTheme" title="切换主题">
        <Transition name="theme-icon" mode="out-in">
          <component :is="isDark ? LightIcon : DarkIcon" :key="isDark ? 'light' : 'dark'" :size="24"
            color="var(--glass-text-color)" />
        </Transition>
      </button>
    </div>
  </div>

  <Teleport to="body">
    <div class="mobile-sidebar-trigger">
      <SidebarButton v-model="isSidebarOpen" />
    </div>
  </Teleport>
</template>

<style scoped>
.top-container {
  height: 64px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: center;
  padding: 0 48px;

  background: var(--glass-component-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);

  /* 顶部直角，底部圆角 */
  border-radius: 0 0 var(--glass-border-radius-sm) var(--glass-border-radius-sm);
  transition: var(--theme-surface-transition), transform 0.3s ease-in-out;

  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 500;
}

/* 隐藏状态：向上平移自身高度 */
.navbar--hidden {
  transform: translateY(-100%);
}

.left-section {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  justify-self: start;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  width: fit-content;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

.logo-wrapper img {
  width: 60px;
  height: 60px;
  object-fit: contain;
}

.logo-text {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--glass-text-color);
  letter-spacing: 0.5px;
}

.center-section {
  display: flex;
  justify-content: center;
  align-items: center;
}

.nav-list {
  display: flex;
  flex-wrap: nowrap;
  list-style: none;
  gap: 8px;
  margin: 0;
  padding: 0;
}

.nav-link {
  text-decoration: none;
  color: var(--glass-text-color);
  font-weight: 500;
  font-size: 1.1rem;
  white-space: nowrap;
  word-break: keep-all;
  transition: all 0.3s ease;
  position: relative;
  opacity: 0.8;
  padding: 4px 12px;
  /*
  border: 1px solid red;
  */
}

.nav-link:hover {
  opacity: 1;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: var(--glass-text-color);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link--active {
  opacity: 1;
}

.nav-link--active::after {
  width: 100%;
}

.right-section {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 6px;
}

.theme-toggle-btn {
  background: transparent;
  border: none;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease, transform 0.2s ease;
  color: var(--glass-text-color);
}

.theme-toggle-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: rotate(15deg);
}

.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.theme-icon-enter-from {
  opacity: 0;
  transform: scale(0.7) rotate(-20deg);
}

.theme-icon-leave-to {
  opacity: 0;
  transform: scale(0.7) rotate(20deg);
}

.mobile-sidebar-trigger {
  display: none;
  position: fixed;
  top: 12px;
  right: 16px;
  align-items: center;
  justify-content: center;
  color: var(--glass-text-color);
  border-radius: 50%;
  z-index: 1300;
}

@media (max-width: 1024px) {
  .top-container {
    padding: 0 24px;
  }
}

/* 响应式适配 */
@media (max-width: 768px) {
  .top-container {
    padding: 0 16px;
    grid-template-columns: auto 1fr auto;
    gap: 16px;
  }

  /* 小屏幕隐藏文字 */
  .logo-text {
    display: none;
  }

  .center-section {
    display: none;
  }

  .theme-toggle-btn {
    margin-right: 24px;
  }

  .mobile-sidebar-trigger {
    display: flex;
  }
}
</style>
