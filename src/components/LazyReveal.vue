<script setup>
import {computed, nextTick, onMounted, onUnmounted, ref} from "vue";

// 元素进入视口前只保留占位，减少初始挂载内容。
const props = defineProps({
  tag: {
    type: String,
    default: "div"
  },
  // 占位高度，建议与真实卡片的 min-height 接近，避免懒加载前后布局跳动。
  placeholderHeight: {
    type: [Number, String],
    default: null
  },
  // 提前触发的距离。值越大，元素会越早开始挂载。
  rootMargin: {
    type: String,
    default: "160px 0px"
  },
  // 进入视口后需要达到的可见比例。
  // 值越小越容易触发，值越大越接近“真正滚到眼前才触发”。
  threshold: {
    type: [Number, Array],
    default: 0.36
  },
  // 显现动画延迟，适合做网格卡片的错峰入场。
  delay: {
    type: [Number, String],
    default: 0
  }
});

const rootRef = ref(null);
const hasRendered = ref(false);
const isVisible = ref(false);
const prefersReducedMotion = ref(false);

let observer = null;
let revealFrameId = null;
let mediaQueryList = null;

// 允许直接传数字，也允许传 "240px" 这种完整 CSS 值。
const normalizeCssSize = (value) => {
  if (value == null || value === "") {
    return null;
  }

  return typeof value === "number" ? `${value}px` : value;
};

const normalizeCssTime = (value) => {
  if (value == null || value === "" || value === 0) {
    return null;
  }

  return typeof value === "number" ? `${value}ms` : value;
};

// 占位块只负责“先占住空间”，防止未挂载时页面突然塌陷。
const placeholderStyle = computed(() => {
  const minHeight = normalizeCssSize(props.placeholderHeight);
  return minHeight ? {minHeight} : undefined;
});

// delay 只作用于显现动画，不影响观察器开始监听的时机。
const revealStyle = computed(() => {
  const transitionDelay = normalizeCssTime(props.delay);
  return transitionDelay ? {transitionDelay} : undefined;
});

const disconnectObserver = () => {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
};

const cancelRevealFrame = () => {
  if (revealFrameId !== null) {
    cancelAnimationFrame(revealFrameId);
    revealFrameId = null;
  }
};

const handleMotionPreferenceChange = (event) => {
  prefersReducedMotion.value = event.matches;

  if (event.matches && hasRendered.value) {
    isVisible.value = true;
  }
};

// 真正进入视口后再切换为真实内容，并在下一帧开启动画，
// 这样浏览器能先完成 DOM 挂载，再执行过渡。
const revealContent = async () => {
  if (hasRendered.value) {
    return;
  }

  hasRendered.value = true;
  await nextTick();

  if (prefersReducedMotion.value) {
    isVisible.value = true;
    return;
  }

  cancelRevealFrame();
  revealFrameId = requestAnimationFrame(() => {
    isVisible.value = true;
    revealFrameId = null;
  });
};

onMounted(() => {
  if (typeof window === "undefined") {
    hasRendered.value = true;
    isVisible.value = true;
    return;
  }

  if (typeof window.matchMedia === "function") {
    mediaQueryList = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.value = mediaQueryList.matches;

    if (typeof mediaQueryList.addEventListener === "function") {
      mediaQueryList.addEventListener("change", handleMotionPreferenceChange);
    } else if (typeof mediaQueryList.addListener === "function") {
      mediaQueryList.addListener(handleMotionPreferenceChange);
    }
  }

  if (typeof IntersectionObserver !== "function") {
    hasRendered.value = true;
    isVisible.value = true;
    return;
  }

  observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting) {
          return;
        }

        revealContent();
        disconnectObserver();
      },
      {
        rootMargin: props.rootMargin,
        threshold: props.threshold
      }
  );

  if (rootRef.value) {
    observer.observe(rootRef.value);
  }
});

onUnmounted(() => {
  disconnectObserver();
  cancelRevealFrame();

  if (!mediaQueryList) {
    return;
  }

  if (typeof mediaQueryList.removeEventListener === "function") {
    mediaQueryList.removeEventListener("change", handleMotionPreferenceChange);
  } else if (typeof mediaQueryList.removeListener === "function") {
    mediaQueryList.removeListener(handleMotionPreferenceChange);
  }
});
</script>

<template>
  <component :is="tag" ref="rootRef" class="lazy-reveal">
    <div
        v-if="hasRendered"
        class="lazy-reveal__content"
        :class="{ 'lazy-reveal__content--visible': isVisible }"
        :style="revealStyle"
    >
      <slot/>
    </div>
    <div v-else class="lazy-reveal__placeholder" :style="placeholderStyle" aria-hidden="true"></div>
  </component>
</template>

<style scoped>
.lazy-reveal {
  display: block;
  width: 100%;
  height: 100%;
  /* 全局显现动画时长 */
  --lazy-reveal-duration: 0.8s;
}

.lazy-reveal__content {
  /* 让包装层在 grid/flex 场景里把整行高度继续传递给内部卡片。 */
  display: grid;
  height: 100%;
  opacity: 0;
  transform: translate3d(0, 24px, 0);
  transition: opacity var(--lazy-reveal-duration) ease,
  transform var(--lazy-reveal-duration) cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}

.lazy-reveal__content--visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.lazy-reveal__placeholder {
  width: 100%;
  height: 100%;
  border-radius: var(--glass-border-radius);
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
}

@media (prefers-reduced-motion: reduce) {
  .lazy-reveal__content {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
