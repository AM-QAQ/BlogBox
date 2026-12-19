<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

const emit = defineEmits(['complete']);
const svgContainer = ref(null);
const blocks = [];
// 每行的六边形数量
const row = 15;
// 每列的六边形数量（行数）
const line = 15;
let isCompleted = false;

const createBlocks = () => {
  if (!svgContainer.value) return;
  
  for (let l = 0; l < line; l++) {
    let g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    for (let r = 0; r < row; r++) {
      let use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("class", "loading_block");
      use.setAttribute("href", "#loading_hexagon");
      // 86.5: 相邻六边形的水平间距
      // 43.3: 奇数行向右偏移的距离（用于蜂窝排列）
      use.setAttribute("x", `${l % 2 ? 86.5 * r : 86.5 * r + 43.3}`);
      // 74.5: 相邻六边形的竖直间距
      use.setAttribute("y", `${74.5 * l}`);
      use.setAttribute("transform-origin", "50 50");
      g.appendChild(use);
      blocks.push(use);
    }
    svgContainer.value.appendChild(g);
  }
};

const playAnimation = () => {
  if (!blocks.length) return;
  
  const tl = gsap.timeline({
    onComplete: () => {
      if (!isCompleted) {
        isCompleted = true;
        emit('complete');
      }
    }
  });

  // 移除线条加载过程，直接展示完整的描边，然后进行缩放消失动画
  tl.set(blocks, {
      "stroke-dashoffset": 0,
      "stroke-opacity": 1,
    })
    .to(blocks, {
      scale: 0,              // 缩放至 0
      opacity: 0,            // 透明度变为 0
      duration: 1,           // 单个方块的动画时长（秒）
      ease: "power2.out",    // 缓动函数：加速度递减
      stagger: {
        from: "center",      // 动画从中心向外扩散
        each: 0.004          // 每个方块之间的延迟（秒）
      }
    }, "+=0.4"); // 相对延迟时间：展示完整线条后等待 0.4 秒再开始消失
};

onMounted(() => {
  // 创建六边形网格
  createBlocks();
  
  // 延迟启动时间
  setTimeout(() => {
    playAnimation();
  }, 100); // 延迟时间
});
</script>

<template>
  <div class="loading-wrapper">
    <svg class="loading-svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" ref="svgContainer">
      <defs>
        <polygon id="loading_hexagon" points="0,-50 43.3,-25 43.3,25 0,50 -43.3,25 -43.3,-25" />
      </defs>
    </svg>
  </div>
</template>

<style scoped>
.loading-wrapper {
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  /* 使用 100% 替代 100vw，防止出现横向滚动条或宽度计算抖动 */
  width: 100%;
  height: 100vh;
  background: transparent;
  z-index: 99999; /* 确保在最顶层 */
  overflow: hidden;
  pointer-events: none; /* 防止遮挡交互，虽然加载时不能交互 */
}

.loading-svg {
  position: absolute;
  /* 同理使用 100% 替代 100vw */
  width: 100%;
  height: 100vh;
}

/* 多边形基础颜色，使用纯实色的背景色，这样缩小时能直接露出底层内容 */
#loading_hexagon {
  fill: var(--glass-bg-color);
}

/* 动态生成的 block 样式，描边颜色使用项目的文本色以适配深浅主题 */
:deep(.loading_block) {
  stroke: var(--glass-text-color);
  stroke-width: 1.5;
  stroke-dasharray: 100;
  stroke-opacity: 0;
}
</style>
