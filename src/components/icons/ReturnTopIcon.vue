<template>
  <svg xmlns="http://www.w3.org/2000/svg" :height=size viewBox="0 -960 960 960" :width=size :fill=color>
    <path d="m296-224-56-56 240-240 240 240-56 56-184-183-184 183Zm0-240-56-56 240-240 240 240-56 56-184-183-184 183Z"/>
  </svg>
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: "#e3e3e3"
  },
  size: {
    type: Number,
    default: 24
  }
})
</script>