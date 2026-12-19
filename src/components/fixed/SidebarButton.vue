<template>
  <div 
    class="sidebar-wrap" 
    :class="{ active: modelValue }" 
    @click="toggle"
  >
    <span class="sidebar-line"></span>
  </div>
</template>

<script>
export default {
  name: 'SidebarButton',
  props: {
    // 使用 v-model 控制开关状态
    modelValue: {
      type: Boolean,
      default: false
    },
    // 可选：自定义颜色
    color: {
      type: String,
      default: 'currentColor'
    }
  },
  emits: ['update:modelValue', 'toggle'],
  methods: {
    toggle() {
      const newValue = !this.modelValue;
      this.$emit('update:modelValue', newValue);
      this.$emit('toggle', newValue);
    }
  }
}
</script>

<style scoped>
/* 容器样式 */
.sidebar-wrap {
  width: 40px; /* 适当增加点击区域 */
  height: 40px;
  position: relative;
  /* 垂直居中对齐 */
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 中间线条 */
.sidebar-line {
  display: block;
  width: 18px;
  height: 2px;
  background-color: currentColor; /* 使用当前字体颜色或父级颜色 */
  border-radius: 2px;
  position: relative;
  transition: transform 0.4s ease-in-out;
}

/* 上下线条 (伪元素) */
.sidebar-line::before,
.sidebar-line::after {
  content: "";
  position: absolute;
  display: block;
  width: 18px;
  height: 2px;
  background-color: inherit; /* 继承中间线的颜色 */
  border-radius: 2px;
  transition: transform 0.4s ease-in-out;
}

/* 上线条初始位置 */
.sidebar-line::after {
  top: -6px;
}

/* 下线条初始位置 */
.sidebar-line::before {
  bottom: -6px; /* 注意这里用 bottom 或者 top: 5px 都可以，原CSS用了 bottom */
}

/* 1. 中间线旋转 45度 */
.sidebar-wrap.active .sidebar-line {
  transform: rotate(45deg);
}

/* 2. 上线条位移并旋转 */
/* 向下移5px(回到中间)，然后逆时针旋转90度 */
.sidebar-wrap.active .sidebar-line::after {
  transform: translate(0, 5px) rotate(-90deg);
}

/* 3. 下线条位移并旋转 */
/* 向上移5px(回到中间)，然后逆时针旋转90度 */
.sidebar-wrap.active .sidebar-line::before {
  transform: translate(0, -5px) rotate(-90deg);
}
</style>
