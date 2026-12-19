<template>
  <div class="particle-container">
    <canvas id="particle-canvas" resize></canvas>
  </div>
</template>

<script>
// 需要安装 paper 依赖: npm install paper
import paper from 'paper';

export default {
  name: 'ParticleBackground',
  data() {
    return {
      count: 18, // 粒子数量
      stars: [], // 存储粒子实例
      mousePos: null,
      position: null,
      canvasId: 'particle-canvas'
    };
  },
  mounted() {
    this.initPaper();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousemove', this.onMouseMove);
  },
  beforeUnmount() {
    // 组件销毁时清理 paper 项目及事件监听，防止内存泄漏
    if (paper.project) {
      paper.project.remove();
    }
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
  },
  methods: {
    initPaper() {
      const canvas = document.getElementById(this.canvasId);
      // 在 canvas 上初始化 paper
      paper.setup(canvas);

      // 初始化位置
      // 默认鼠标位置偏移一点，产生初始移动感
      this.mousePos = paper.view.center.add([paper.view.bounds.width / 3, 100]);
      this.position = paper.view.center;

      // 创建背景和粒子
      this.buildStars();

      // 绑定帧动画事件
      paper.view.onFrame = this.onFrame;
    },

    onResize() {
      // Paper.js 的 resize 属性会自动处理 canvas 大小调整
      // 但我们需要重新计算一些依赖视口大小的变量或重置状态
      if (paper.project) {
        paper.project.clear();
        this.stars = [];
        this.buildStars();
        this.position = paper.view.center;
      }
    },

    onMouseMove(event) {
      // 更新鼠标位置
      if (this.mousePos) {
        this.mousePos.x = event.clientX;
        this.mousePos.y = event.clientY;
      }
    },

    buildStars() {
      // 创建一个粒子符号(Symbol)，复用以提高性能
      const path = new paper.Path.Circle({
        center: [0, 0],
        radius: 3,
        fillColor: 'white',
        strokeColor: 'white'
      });
      const symbol = new paper.Symbol(path);

      // 批量放置粒子
      for (let i = 0; i < this.count; i++) {
        // 在视图范围内随机生成位置
        const center = paper.Point.random().multiply(paper.view.size);
        const placed = symbol.place(center);
        
        // 设置不同大小，制造远近感 (0.01 - 1.01倍缩放)
        placed.scale(i / this.count + 0.01);
        
        // 存储每个粒子的自定义运动向量
        placed.data = {
          vector: new paper.Point({
            angle: Math.random() * 360,
            length: (i / this.count) * Math.random() / 5
          })
        };
        this.stars.push(placed);
      }
    },

    onFrame(event) {
      if (!this.position || !this.mousePos) return;

      // 视点跟随鼠标的平滑移动逻辑 (缓动)
      // position 向 mousePos 移动 1/10 的距离
      this.position = this.position.add(this.mousePos.subtract(this.position).divide(10));
      
      // 计算偏移向量
      const vector = paper.view.center.subtract(this.position).divide(10);
      
      // 移动所有粒子
      this.moveStars(vector.multiply(3));
    },

    moveStars(vector) {
      for (let i = 0; i < this.stars.length; i++) {
        const item = this.stars[i];
        
        // 视差效果：粒子越大（越近），移动受鼠标影响越明显
        const size = item.bounds.size;
        const length = vector.length / 10 * size.width / 10;
        
        // 更新位置：鼠标影响向量 + 粒子固有漂浮向量
        item.position = item.position.add(vector.normalize(length).add(item.data.vector));
        
        // 边界检查，实现无限循环
        this.keepInView(item);
      }
    },

    keepInView(item) {
      const position = item.position;
      const viewBounds = paper.view.bounds;
      const itemBounds = item.bounds;

      // 如果在视图内，不做处理
      if (position.isInside(viewBounds)) return;

      // 超出边界时，瞬移到对侧，保持连续性
      if (position.x > viewBounds.width + 5) {
        position.x = -itemBounds.width;
      }
      if (position.x < -itemBounds.width - 5) {
        position.x = viewBounds.width;
      }
      if (position.y > viewBounds.height + 5) {
        position.y = -itemBounds.height;
      }
      if (position.y < -itemBounds.height - 5) {
        position.y = viewBounds.height;
      }
    }
  }
};
</script>

<style scoped>
.particle-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1; /* 确保背景在内容之下 */
  overflow: hidden;
  pointer-events: none;
}

canvas[resize] {
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
