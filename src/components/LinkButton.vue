<script setup>
import defaultAvatar from '@/assets/images/avatar.png';

defineProps({
  color: {
    type: String,
    default: "#393a3b"
  },
  icon: {
    type: String,
    default: defaultAvatar
  },
  title: {
    type: String,
    default: "User"
  },
  text: {
    type: String,
    default: "@username"
  }
})
</script>

<template>
  <div class="link-button-container ">
    <div class="link-button">
      <div class="bubble-section">
        <div class="bubble-icon">
          <img :src="icon" alt="icon"/>
        </div>
        <div class="bubble-content">
          <div class="bubble-title">{{ title }}</div>
          <div class="bubble-text">{{ text }}</div>
        </div>
      </div>

      <div class="link-button-text">
        联系我
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 容器保持简洁 */
.link-button-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.link-button {
  position: relative;
  font-weight: bold;
  text-align: center;
  background: var(--glass-component-bg);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  padding: 12px 0;
  width: 80%;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.bubble-section {
  color: #fff;
  gap: 15px;
  position: absolute;
  left: 50%;
  bottom: 100%;
  width: max-content;
  transform: translateX(-50%) translateY(30px) scale(0.7);
  transform-origin: center bottom;

  display: flex;
  align-items: center;
  padding: 24px 36px;
  background: v-bind(color);
  backdrop-filter: blur(10px);
  border-radius: var(--glass-border-radius-sm);

  opacity: 0;
  pointer-events: none;
  will-change: transform, opacity;
  transition:
    transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
    opacity 0.24s ease;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  border: 2px solid #4e4e50;
}

.bubble-icon {
  flex: 0 0 60px;
  width: 60px;
  height: 60px;
  min-width: 60px;
  min-height: 60px;
  border-radius: var(--glass-border-radius-sm);
  border: var(--glass-component-border);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateZ(0);
}

.bubble-icon img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(0.94);
  transform-origin: center;
  backface-visibility: hidden;
  will-change: transform;
  transition: transform 0.46s cubic-bezier(0.22, 1, 0.36, 1);
}

.bubble-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  white-space: nowrap;
  gap: 5px;
}

.bubble-title {
  font-size: 1.5rem;
}

.bubble-text {
  font-size: 1rem;
}

.link-button:hover {
  transform: translateY(-4px);
}

.link-button:hover .bubble-section {
  opacity: 1;
  transform: translateX(-50%) translateY(-15px) scale(1);
  pointer-events: auto;
}

.link-button:hover .bubble-icon img {
  transform: scale(1);
}

.link-button:active {
  transform: translateY(4px);
}

.link-button-text {
  font-size: 1.2rem;
  transition: color 0.3s ease;
}
</style>
