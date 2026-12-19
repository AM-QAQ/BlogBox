<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import gsap from "gsap";

const cursorRoot = ref(null);
const cursorFrame = ref(null);
const cursorDot = ref(null);
const cornerTopLeft = ref(null);
const cornerTopRight = ref(null);
const cornerBottomLeft = ref(null);
const cornerBottomRight = ref(null);
const isCursorEnabled = ref(false);

// 磁吸目标范围：这里决定哪些元素会触发四角吸附。
// 额外支持 .magnetic-target / [data-cursor-target]，方便给特殊容器手动开关效果。
const CLICKABLE_SELECTOR = [
  "a[href]",
  "button",
  "input",
  "select",
  "textarea",
  "summary",
  "[role='button']",
  "[onclick]",
  ".magnetic-target",
  "[data-cursor-target]"
].join(",");

// 磁吸排除范围：适合遮罩层这类本身有 click 逻辑、但不希望被整块吸附的元素。
// data-cursor-ignore 只忽略元素自身；data-cursor-ignore-tree 会连同子元素一起忽略。
const IGNORE_SELF_SELECTOR = ".magnetic-ignore, [data-cursor-ignore]";
const IGNORE_TREE_SELECTOR = ".magnetic-ignore-tree, [data-cursor-ignore-tree]";

// 光标启用条件：只在支持悬停且是精细指针的设备上启用，触屏设备保留系统行为。
const CURSOR_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";
// 用户系统设置为“减少动态效果”时禁用自定义光标，避免隐藏系统鼠标后没有可见指针。
const MOTION_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";
// 四个角标的边长，需和 CSS 里的 .custom-cursor__corner width/height 保持一致。
const DEFAULT_CORNER_SIZE = 12;
// 空闲状态下四个角标离中心圆点的距离；越大，默认光标框越松散。
const IDLE_OFFSET = 18;
// 磁吸状态下四角与目标元素边界的间距；越大，磁吸框离元素越远。
const MAGNETIC_PADDING = 8;
// 整个光标中心跟随鼠标的耗时；越小越跟手，越大越有拖尾感。
const ROOT_FOLLOW_DURATION = 0.08;
// 四个角标吸附目标边界的耗时；越小越利落，越大越柔和。
const CORNER_FOLLOW_DURATION = 0.28;

let pointerX = 0;
let pointerY = 0;
let hoverTarget = null;
let rootXTo = null;
let rootYTo = null;
let cornerXTo = [];
let cornerYTo = [];
let rotateTween = null;
let frameId = null;
let mediaQueryList = null;
let motionMediaQueryList = null;
let hideCursorStyle = null;

const isElementDisabled = (element) => {
  return (
    element.matches?.(":disabled") ||
    element.getAttribute?.("aria-disabled") === "true" ||
    element.hasAttribute?.("disabled") ||
    element.closest?.("[inert]")
  );
};

const hasVueClickHandler = (element) => {
  const symbols = Object.getOwnPropertySymbols(element);

  return symbols.some((symbol) => {
    const invokers = element[symbol];

    if (!invokers || typeof invokers !== "object") {
      return false;
    }

    return Object.keys(invokers).some((key) => key.toLowerCase() === "onclick");
  });
};

const hasInlineOrNativeClick = (element) => {
  return typeof element.onclick === "function" || element.hasAttribute?.("onclick");
};

// Vue 的 @click 不一定会变成 HTML onclick 属性，因此这里同时检查 Vue 内部事件 invoker。
const isClickableElement = (element) => {
  if (!(element instanceof Element) || element.closest(".custom-cursor")) {
    return false;
  }

  if (element.matches(IGNORE_SELF_SELECTOR) || element.closest(IGNORE_TREE_SELECTOR)) {
    return false;
  }

  if (isElementDisabled(element)) {
    return false;
  }

  return (
    element.matches(CLICKABLE_SELECTOR) ||
    hasInlineOrNativeClick(element) ||
    hasVueClickHandler(element)
  );
};

const findClickableTarget = (node) => {
  if (!(node instanceof Element)) {
    return null;
  }

  let current = node;

  while (current && current !== document.body && current !== document.documentElement) {
    if (isClickableElement(current)) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
};

const isHoverTargetUnavailable = () => {
  return !(hoverTarget instanceof Element) || !hoverTarget.isConnected || !document.body.contains(hoverTarget);
};

const setCornerTargets = (targets) => {
  targets.forEach(([x, y], index) => {
    cornerXTo[index]?.(x);
    cornerYTo[index]?.(y);
  });
};

const moveCornersToIdle = () => {
  setCornerTargets([
    [-IDLE_OFFSET, -IDLE_OFFSET],
    [IDLE_OFFSET - DEFAULT_CORNER_SIZE, -IDLE_OFFSET],
    [-IDLE_OFFSET, IDLE_OFFSET - DEFAULT_CORNER_SIZE],
    [IDLE_OFFSET - DEFAULT_CORNER_SIZE, IDLE_OFFSET - DEFAULT_CORNER_SIZE]
  ]);
};

const moveCornersToTarget = (target) => {
  const rect = target.getBoundingClientRect();

  // 四角坐标以鼠标当前位置为原点，所以需要减去 pointerX / pointerY。
  setCornerTargets([
    [rect.left - MAGNETIC_PADDING - pointerX, rect.top - MAGNETIC_PADDING - pointerY],
    [rect.right + MAGNETIC_PADDING - pointerX - DEFAULT_CORNER_SIZE, rect.top - MAGNETIC_PADDING - pointerY],
    [rect.left - MAGNETIC_PADDING - pointerX, rect.bottom + MAGNETIC_PADDING - pointerY - DEFAULT_CORNER_SIZE],
    [
      rect.right + MAGNETIC_PADDING - pointerX - DEFAULT_CORNER_SIZE,
      rect.bottom + MAGNETIC_PADDING - pointerY - DEFAULT_CORNER_SIZE
    ]
  ]);
};

const startRotate = () => {
  if (!cursorFrame.value) {
    return;
  }

  if (rotateTween) {
    rotateTween.play();
    return;
  }

  rotateTween = gsap.to(cursorFrame.value, {
    rotation: 360,
    duration: 2,
    repeat: -1,
    ease: "none"
  });
};

const stopRotate = () => {
  if (!rotateTween) {
    return;
  }

  rotateTween.pause(0);
};

const resetMagneticState = () => {
  hoverTarget = null;
  startRotate();
  moveCornersToIdle();
};

const syncHoverTarget = (eventTarget) => {
  const nextTarget = findClickableTarget(eventTarget);

  if (nextTarget === hoverTarget) {
    return;
  }

  hoverTarget = nextTarget;

  if (hoverTarget) {
    stopRotate();
    return;
  }

  resetMagneticState();
};

const updateCursor = () => {
  rootXTo?.(pointerX);
  rootYTo?.(pointerY);

  if (hoverTarget && isHoverTargetUnavailable()) {
    resetMagneticState();
  }

  if (hoverTarget) {
    moveCornersToTarget(hoverTarget);
  }

  frameId = requestAnimationFrame(updateCursor);
};

const onPointerMove = (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  syncHoverTarget(event.target);
};

const onPointerLeave = () => {
  resetMagneticState();
};

const createQuickSetters = () => {
  const corners = [
    cornerTopLeft.value,
    cornerTopRight.value,
    cornerBottomLeft.value,
    cornerBottomRight.value
  ];

  gsap.set(cursorRoot.value, { x: pointerX, y: pointerY });
  gsap.set(cursorDot.value, { xPercent: -50, yPercent: -50 });

  rootXTo = gsap.quickTo(cursorRoot.value, "x", {
    duration: ROOT_FOLLOW_DURATION,
    ease: "power3.out"
  });
  rootYTo = gsap.quickTo(cursorRoot.value, "y", {
    duration: ROOT_FOLLOW_DURATION,
    ease: "power3.out"
  });

  cornerXTo = corners.map((corner) =>
    gsap.quickTo(corner, "x", {
      duration: CORNER_FOLLOW_DURATION,
      ease: "power3.out"
    })
  );
  cornerYTo = corners.map((corner) =>
    gsap.quickTo(corner, "y", {
      duration: CORNER_FOLLOW_DURATION,
      ease: "power3.out"
    })
  );
};

const hideNativeCursor = () => {
  if (hideCursorStyle || typeof document === "undefined") {
    return;
  }

  hideCursorStyle = document.createElement("style");
  hideCursorStyle.id = "custom-cursor-native-hide";
  hideCursorStyle.textContent = `
    html.custom-cursor-active,
    html.custom-cursor-active * {
      cursor: none !important;
    }
  `;
  document.head.appendChild(hideCursorStyle);
  document.documentElement.classList.add("custom-cursor-active");
};

const showNativeCursor = () => {
  document.documentElement.classList.remove("custom-cursor-active");

  if (!hideCursorStyle) {
    return;
  }

  hideCursorStyle.remove();
  hideCursorStyle = null;
};

const startCursor = () => {
  if (isCursorEnabled.value || !cursorRoot.value) {
    return;
  }

  pointerX = window.innerWidth / 2;
  pointerY = window.innerHeight / 2;
  isCursorEnabled.value = true;
  createQuickSetters();
  moveCornersToIdle();
  startRotate();
  hideNativeCursor();
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave);
  frameId = requestAnimationFrame(updateCursor);
};

const stopCursor = () => {
  window.removeEventListener("pointermove", onPointerMove);
  document.removeEventListener("pointerleave", onPointerLeave);

  if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }

  rotateTween?.kill();
  rotateTween = null;
  hoverTarget = null;
  rootXTo = null;
  rootYTo = null;
  cornerXTo = [];
  cornerYTo = [];
  isCursorEnabled.value = false;
  showNativeCursor();
};

const syncCursorAvailability = () => {
  const canUseCursor = Boolean(mediaQueryList?.matches) && !motionMediaQueryList?.matches;

  if (canUseCursor) {
    startCursor();
    return;
  }

  stopCursor();
};

onMounted(() => {
  if (typeof window === "undefined") {
    return;
  }

  mediaQueryList = window.matchMedia(CURSOR_MEDIA_QUERY);
  motionMediaQueryList = window.matchMedia(MOTION_MEDIA_QUERY);
  syncCursorAvailability();

  if (typeof mediaQueryList.addEventListener === "function") {
    mediaQueryList.addEventListener("change", syncCursorAvailability);
  } else if (typeof mediaQueryList.addListener === "function") {
    mediaQueryList.addListener(syncCursorAvailability);
  }

  if (typeof motionMediaQueryList.addEventListener === "function") {
    motionMediaQueryList.addEventListener("change", syncCursorAvailability);
  } else if (typeof motionMediaQueryList.addListener === "function") {
    motionMediaQueryList.addListener(syncCursorAvailability);
  }
});

onBeforeUnmount(() => {
  if (mediaQueryList) {
    if (typeof mediaQueryList.removeEventListener === "function") {
      mediaQueryList.removeEventListener("change", syncCursorAvailability);
    } else if (typeof mediaQueryList.removeListener === "function") {
      mediaQueryList.removeListener(syncCursorAvailability);
    }
  }

  if (motionMediaQueryList) {
    if (typeof motionMediaQueryList.removeEventListener === "function") {
      motionMediaQueryList.removeEventListener("change", syncCursorAvailability);
    } else if (typeof motionMediaQueryList.removeListener === "function") {
      motionMediaQueryList.removeListener(syncCursorAvailability);
    }
  }

  stopCursor();
});
</script>

<template>
  <Teleport to="body">
    <div v-show="isCursorEnabled" ref="cursorRoot" class="custom-cursor" aria-hidden="true">
      <div ref="cursorDot" class="custom-cursor__dot"></div>
      <div ref="cursorFrame" class="custom-cursor__frame">
        <div ref="cornerTopLeft" class="custom-cursor__corner custom-cursor__corner--top-left"></div>
        <div ref="cornerTopRight" class="custom-cursor__corner custom-cursor__corner--top-right"></div>
        <div ref="cornerBottomLeft" class="custom-cursor__corner custom-cursor__corner--bottom-left"></div>
        <div ref="cornerBottomRight" class="custom-cursor__corner custom-cursor__corner--bottom-right"></div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.custom-cursor {
  /* 光标主色。因为用了 difference 混合模式，白色会在深浅背景上自动反相。 */
  --custom-cursor-color: #ffffff;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 5000;
  width: 0;
  height: 0;
  pointer-events: none;
  user-select: none;
  /* 如果想要固定颜色而不是反相效果，可以删掉这一行。 */
  mix-blend-mode: difference;
}

.custom-cursor__dot,
.custom-cursor__frame,
.custom-cursor__corner {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  will-change: transform;
}

.custom-cursor__dot {
  /* 中心圆点大小；这里只影响视觉尺寸，不影响磁吸范围。 */
  width: 4px;
  height: 4px;
  border-radius: 9999px;
  background: var(--custom-cursor-color);
}

.custom-cursor__frame {
  width: 0;
  height: 0;
}

.custom-cursor__corner {
  /* 角标边长需要和脚本里的 DEFAULT_CORNER_SIZE 一致。 */
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border-color: var(--custom-cursor-color);
  /* 角标线条粗细；增大会更醒目，但过粗会显得笨重。 */
  border-width: 3px;
}

.custom-cursor__corner--top-left {
  border-top-style: solid;
  border-left-style: solid;
}

.custom-cursor__corner--top-right {
  border-top-style: solid;
  border-right-style: solid;
}

.custom-cursor__corner--bottom-left {
  border-bottom-style: solid;
  border-left-style: solid;
}

.custom-cursor__corner--bottom-right {
  border-bottom-style: solid;
  border-right-style: solid;
}

@media (prefers-reduced-motion: reduce) {
  .custom-cursor {
    display: none;
  }
}
</style>
