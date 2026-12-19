<script setup>
import {onMounted, ref} from "vue";
import TypeIt from "typeit";

const messages = [
  "正在探索未知的代码领域...",
  "今天也是充满创意的一天",
  "正在构建更美好的数字世界。",
  "所有的代码，都是写给未来的情书。"
];

// 获取随机句子的函数
const getRandomText = () => {
  return messages[Math.floor(Math.random() * messages.length)];
};

const initTypeIt = () => {
  new TypeIt("#typewriter", {
    speed: 200,          // 打字速度
    startDelay: 2000,     // 开始前的延迟
    waitUntilVisible: true,
  })
      // 打印随机生成的句子
      .type(getRandomText())
      // 停顿 3 秒
      .pause(3500)
      // 全选/退格删除
      .delete()
      // 完成后执行逻辑
      .exec(async () => {
        // 销毁当前实例，重新开始以保证随机性
        // 如果不销毁直接循环，TypeIt 的队列会固定下来
        initTypeIt();
      })
      .go();
};

onMounted(() => {
  initTypeIt();
});
</script>

<template>
  <div class="container">
    <span id="typewriter" class="text-display"></span>
  </div>
</template>

<style scoped>
.container {
  font-size: 1rem;
  opacity: 0.8;
  font-weight: 500;
}

.text-display {
  color: var(--glass-text-color);
}
</style>