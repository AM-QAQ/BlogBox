<script setup>
import Top from "../components/fixed/Top.vue";
import BaseInfo from "../components/fixed/BaseInfo.vue";

import BgParallax from "@/components/background/BgParallax.vue";
import ReturnTopIcon from "@/components/icons/ReturnTopIcon.vue";
import { defineAsyncComponent, onMounted, onUnmounted, ref } from "vue";

const BgParticle = defineAsyncComponent(() => import("../components/background/BgParticle.vue"));

const showParticles = ref(false)
let frame
onMounted(() => {
  frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => { showParticles.value = true })
  })
})
onUnmounted(() => cancelAnimationFrame(frame))

const showReturnTop = ref(false);
let scrollContainer = null;

const getPageScroller = () => {
  if (typeof document === "undefined") return null;
  return document.querySelector("[data-app-scroll-container]");
};

const updateReturnTopVisible = () => {
  const scrollTop = scrollContainer?.scrollTop ?? window.scrollY;
  showReturnTop.value = scrollTop > 120;
};

const scrollPageToTop = (behavior = "auto") => {
  const target = scrollContainer ?? getPageScroller();

  if (target) {
    target.scrollTo({
      top: 0,
      behavior
    });
    return;
  }

  window.scrollTo({
    top: 0,
    behavior
  });
};

const scrollToTop = () => {
  scrollPageToTop("smooth");
};

const handleRouteLeaveStart = () => {
  showReturnTop.value = false;
};

const handleRouteAfterLeave = () => {
  scrollPageToTop();
  updateReturnTopVisible();
};

const handleRouteAfterEnter = () => {
  updateReturnTopVisible();
};

onMounted(() => {
  scrollContainer = getPageScroller();
  updateReturnTopVisible();
  (scrollContainer ?? window).addEventListener("scroll", updateReturnTopVisible, { passive: true });
});

onUnmounted(() => {
  (scrollContainer ?? window).removeEventListener("scroll", updateReturnTopVisible);
  scrollContainer = null;
});
</script>

<template>
  <div class="layout-default">
    <Top />

    <!-- 视差头部 -->
    <BgParallax />
    <BgParticle v-if="showParticles" />

    <!-- 主体内容区 -->
    <div class="main-content">
      <div class="left-content">
        <BaseInfo />
      </div>
      <div class="right-content">
        <RouterView v-slot="{ Component, route }">
          <Transition
            name="route-content"
            mode="out-in"
            @before-leave="handleRouteLeaveStart"
            @after-leave="handleRouteAfterLeave"
            @after-enter="handleRouteAfterEnter"
          >
            <component :is="Component" :key="route.fullPath" class="route-page" />
          </Transition>
        </RouterView>
      </div>
    </div>
    <Transition name="return-top-fade">
      <button v-if="showReturnTop" class="return-top-btn" type="button" aria-label="返回顶部" @click="scrollToTop">
        <ReturnTopIcon :size="24" color="var(--glass-text-color)" />
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.layout-default {
}

.main-content {
  display: flex;
  width: 70%;
  margin: -440px auto 0;
  position: relative;
  z-index: 10;
  padding-bottom: 40px;
  box-sizing: border-box;
}

.left-content {
  width: 300px;
}

.right-content {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 100px 80px 0 80px;
}

.route-page {
  width: 100%;
}

.route-content-enter-active,
.route-content-leave-active {
  transition: opacity 0.32s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.route-content-enter-from {
  opacity: 0;
  transform: translate3d(0, 24px, 0);
}

.route-content-leave-to {
  opacity: 0;
  transform: translate3d(0, -20px, 0);
}

.return-top-btn {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--glass-border-radius-sm);
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  color: var(--glass-text-color);
  z-index: 500;
  transition: var(--theme-surface-transition), transform 0.3s ease, box-shadow 0.3s ease;
}

.return-top-btn:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
}

.return-top-fade-enter-active,
.return-top-fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.return-top-fade-enter-from,
.return-top-fade-leave-to {
  opacity: 0;
  transform: translateY(24px) scale(0.8);
}

@media (max-width: 1400px) {
  .main-content {
    width: 90%;
  }

  .left-content {
    width: 260px;
  }

  .right-content {
    padding: 100px 40px 0 40px;
  }
}

@media (max-width: 800px) {
  .left-content {
    display: none;
  }
}

@media (max-width: 480px) {
  .right-content {
    padding: 100px 40px 0 40px;
  }

  .return-top-btn {
    right: 12px;
    bottom: 12px;
    width: 42px;
    height: 42px;
  }
}
</style>
