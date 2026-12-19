<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  navOptions: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['update:modelValue', 'navigate']);

const closeSidebar = () => {
  emit('update:modelValue', false);
};

const onNavigate = () => {
  emit('navigate');
  emit('update:modelValue', false);
};

</script>

<template>
  <Teleport to="body">
    <div
      class="sidebar-overlay"
      :class="{ 'sidebar-overlay--visible': props.modelValue }"
      @click="closeSidebar"
    >
      <aside
        :class="['sidebar-container', { 'sidebar-open': props.modelValue }]"
        @click.stop
      >
        <nav class="sidebar-content">
          <RouterLink
            v-for="(item, index) in props.navOptions"
            :key="index"
            :to="item.link"
            class="sidebar-link"
            @click="onNavigate"
          >
            {{ item.name }}
          </RouterLink>
        </nav>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  z-index: 1000;
  display: flex;
  justify-content: flex-end;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}

.sidebar-overlay--visible {
  opacity: 1;
  pointer-events: auto;
}

.sidebar-container {
  width: 300px;
  height: 100vh;
  overflow-y: auto;
  background: var(--glass-component-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: var(--glass-border-radius) 0 0 var(--glass-border-radius);
  position: fixed;
  right: 0;
  top: 0;
  border: var(--glass-component-border);
  border-right: none;
  z-index: 1000;
  padding: 88px 24px 24px;

  transform: translateX(+100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-open {
  transform: translateX(0);
  box-shadow: var(--glass-component-shadow);
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sidebar-link {
  text-decoration: none;
  color: var(--glass-text-color);
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.9;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.sidebar-link:hover {
  opacity: 1;
  transform: translateX(4px);
}

@media (min-width: 769px) {
  .sidebar-overlay,
  .sidebar-container {
    display: none;
  }
}

</style>
