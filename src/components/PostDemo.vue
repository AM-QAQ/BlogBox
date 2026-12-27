<script setup>
import { ref } from 'vue'
import PostCover from './PostCover.vue'

const { cover } = defineProps({ cover: { type: String, required: true } })
const after = ref(false)
const states = {
  cadence: [
    ['每次重置', '前五发在第 0、7、14、21、28 帧，平均间隔 7 帧。'],
    ['保留余量', '前五发在第 0、7、13、19、25 帧，平均间隔 6.25 帧。'],
  ],
  dubbing: [
    ['原时间轴', '中间一句只有 1,000 毫秒，按 1.3 倍速播放还差约 308 毫秒。'],
    ['借用时间', '起点提前 4 毫秒，终点推后 346 毫秒，整段仍是 3.1 秒。'],
  ],
  mount: [
    ['挂载空目录', '容器里看不到 default.conf，配置检查通过，访问首页失败。'],
    ['移除挂载', '只挂载网页目录，默认站点重新可见，首页返回 200 OK。'],
  ],
}[cover]
</script>

<template>
  <figure class="post-demo" :class="{ 'is-after': after }">
    <button type="button" class="demo-art" :aria-label="'切换到' + states[after ? 0 : 1][0]" @click="after = !after">
      <PostCover :cover="cover"/>
    </button>
    <figcaption>
      <div class="demo-options" role="group" aria-label="对比两种处理方式">
        <button v-for="([label], i) in states" :key="label" type="button"
          :aria-pressed="after === Boolean(i)" @click="after = Boolean(i)">{{ label }}</button>
      </div>
      <span aria-live="polite">{{ states[after ? 1 : 0][1] }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.post-demo { max-width: 600px; margin: 1.7em auto; }
.demo-art { display: block; width: 100%; border-radius: 12px; overflow: hidden; }
figcaption { text-align: center; color: var(--muted); font-size: 14px; line-height: 1.65; text-wrap: pretty; }
.demo-options { display: flex; width: fit-content; padding: 3px; background: var(--soft); border-radius: 9px; margin: 14px auto 9px; }
.demo-options button { padding: 6px 16px; border-radius: 7px; min-height: 36px; }
.demo-options button:hover { color: var(--accent); }
.demo-options [aria-pressed=true] { background: var(--surface); box-shadow: 0 1px 4px #0001; color: var(--accent); font-weight: 600; }
@media (max-width: 640px) {
  figcaption span { display: block; min-height: 3.3em; }
  .demo-options button { min-height: 40px; }
}
</style>
