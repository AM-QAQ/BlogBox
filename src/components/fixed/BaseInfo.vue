<script setup>
import {computed} from 'vue';
import {useRouter} from 'vue-router';
import {useUserStore} from '../../utils/store.js';
import avatar from '@/assets/images/avatar.png';
import EmailIcon from '@/components/icons/contact/EmailIcon.vue';
import GitHubIcon from '@/components/icons/contact/GitHubIcon.vue';
import Typewriter from '@/components/Typewriter.vue';
import { email, emailHref, githubUser, githubHref } from '@/data/contact.js';

const userStore = useUserStore();
const router = useRouter();

const isDark = computed(() => userStore.theme === 'dark');
const iconColor = computed(() => (isDark.value ? '#f2f2f7' : '#1c1c1e'));

const toContact = () => {
  router.push('/contact');
};

</script>

<template>
  <div class="base-info-card">
    <div class="avatar-container">
      <img :src="avatar" alt="Avatar" class="avatar"/>
    </div>

    <h2 class="name">AM的个人网页</h2>

    <div class="typewriter-text">
      <Typewriter/>
    </div>

    <div class="social-icons">
      <a
          :href="emailHref"
          class="icon-link"
          :title="'邮箱：' + email"
          :aria-label="'邮箱：' + email"
      >
        <EmailIcon :size="24" :color="iconColor"/>
      </a>
      <a
          :href="githubHref"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-link"
          :title="'GitHub：' + githubUser"
          :aria-label="'GitHub：' + githubUser"
      >
        <GitHubIcon :size="24" :color="iconColor"/>
      </a>
    </div>

    <div class="action-buttons">
      <button class="primary-btn" @click="toContact">联系我</button>
    </div>

    <div class="empty-slot"></div>
    <div class="empty-slot"></div>
  </div>
</template>

<style scoped>
.base-info-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: fixed;
  left: 15%;
  top: calc(50% - 250px);
  width: 300px;
  padding: 32px 24px;
  gap: 24px;
  z-index: 30;
  background: var(--glass-component-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: var(--glass-component-border);
  box-shadow: var(--glass-component-shadow);
  border-radius: var(--glass-border-radius);
  transition: var(--theme-surface-transition);
}

.avatar-container {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--glass-text-color);
  margin: 0;
}

.typewriter-text {
  min-height: 3em;
  max-width: 90%;
}

.social-icons {
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;
}

.icon-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.3s ease;
  background: rgba(255, 255, 255, 0.05);
}

.icon-link:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.icon-link svg {
  transition: fill 0.3s ease;
}

.action-buttons {
  width: 100%;
  display: flex;
  justify-content: center;
}

.primary-btn {
  padding: 10px 48px;
  border-radius: var(--glass-border-radius);
  background: var(--glass-text-color);
  color: var(--glass-bg-color);
  border: none;
  font-weight: 600;
  transition: transform 0.3s ease, background-color 0.6s ease;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  opacity: 0.9;
}

.empty-slot {
  width: 100%;
  height: 40px;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  border-radius: 8px;
}

@media (max-width: 1400px) {
  .base-info-card {
    left: 5%;
    width: 260px;
    padding: 16px 12px;
    gap: 18px;
  }
}
</style>
