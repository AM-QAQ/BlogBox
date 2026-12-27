<script setup>
defineProps({ title: { type: String, required: true } })
</script>

<template>
  <template v-if="title.includes('，')">
    <span v-for="(part, i) in title.split(/(?<=，)/)" :key="i" class="title-clause">{{ part }}</span>
  </template>
  <template v-else>{{ title }}</template>
</template>

<style>
.title-clause { display: inline-block; max-width: 100%; }
</style>
