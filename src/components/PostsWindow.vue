<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import json from "highlight.js/lib/languages/json";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
import bash from "highlight.js/lib/languages/bash";
import python from "highlight.js/lib/languages/python";
import java from "highlight.js/lib/languages/java";
import CloseIcon from "@/components/icons/CloseIcon.vue";
import "highlight.js/styles/github-dark.css";

hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("js", javascript);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("ts", typescript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("html", xml);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("css", css);
hljs.registerLanguage("bash", bash);
hljs.registerLanguage("shell", bash);
hljs.registerLanguage("python", python);
hljs.registerLanguage("py", python);
hljs.registerLanguage("java", java);

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  post: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["close"]);
const loading = ref(false);
const errorMessage = ref("");
const htmlContent = ref("");
const postsWindowContentRef = ref(null);

const resetPostsWindowScroll = async () => {
  await nextTick();
  postsWindowContentRef.value?.scrollTo({
    top: 0,
  });
};

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  breaks: true,
  highlight(value, language) {
    if (language && hljs.getLanguage(language)) {
      return `<pre class="hljs"><code>${hljs.highlight(value, { language, ignoreIllegals: true }).value}</code></pre>`;
    }
    return `<pre class="hljs"><code>${md.utils.escapeHtml(value)}</code></pre>`;
  },
});

const normalizeMarkdown = (value) => {
  let normalized = value.replace(/\r\n/g, "\n").replace(/\\n/g, "\n");

  const parts = normalized.split(/(```[\s\S]*?```|`[^`]*?`)/g);
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) {
      parts[i] = parts[i].replace(/\n{3,}/g, (match) => {
        return "\n\n" + "&nbsp;\n\n".repeat(match.length - 2);
      });
    }
  }
  return parts.join("");
};

const closeWindow = () => {
  emit("close");
};

const onKeydown = (event) => {
  if (event.key === "Escape" && props.open) {
    closeWindow();
  }
};

const loadPostContent = async () => {
  if (!props.post?.contentUrl) {
    htmlContent.value = "";
    errorMessage.value = "文章地址不存在";
    await resetPostsWindowScroll();
    return;
  }

  loading.value = true;
  errorMessage.value = "";
  htmlContent.value = "";

  try {
    const response = await fetch(props.post.contentUrl, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`文章加载失败：${response.status}`);
    }

    const markdown = normalizeMarkdown(await response.text());
    htmlContent.value = md.render(markdown);
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : "文章加载失败";
  } finally {
    loading.value = false;
    await resetPostsWindowScroll();
  }
};

watch(
  () => [props.open, props.post?.contentUrl],
  async ([open]) => {
    if (!open) {
      htmlContent.value = "";
      errorMessage.value = "";
      loading.value = false;
      return;
    }

    await loadPostContent();
  },
  { immediate: true },
);

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="posts-window">
      <div v-if="open" class="posts-window-mask" data-cursor-ignore @click.self="closeWindow">
        <section class="posts-window-panel">
          <header class="posts-window-header">
            <button class="posts-window-close" type="button" aria-label="关闭弹窗" @click="closeWindow">
              <CloseIcon :size="22" color="var(--glass-text-color)" />
            </button>
          </header>
          <main ref="postsWindowContentRef" class="posts-window-content">
            <div class="posts-window-scroll-inner">
              <div v-if="loading" class="posts-window-state">文章加载中...</div>
              <div v-else-if="errorMessage" class="posts-window-state posts-window-error">{{ errorMessage }}</div>
              <article v-else class="posts-window-article" v-html="htmlContent"></article>
            </div>
          </main>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.posts-window-mask {
  position: fixed;
  inset: 0;
  z-index: 2000;
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--posts-window-mask-bg);
  backdrop-filter: blur(12px) saturate(118%);
}

.posts-window-panel {
  width: min(980px, 100%);
  max-height: min(88vh, 920px);
  display: flex;
  flex-direction: column;
  background: var(--posts-window-panel-bg);
  border: var(--glass-component-border);
  border-radius: var(--glass-border-radius);
  box-shadow: var(--glass-component-shadow);
  overflow: hidden;
}

.posts-window-header {
  display: flex;
  justify-content: flex-end;
  padding: 12px 14px;
  background: transparent;
}

.posts-window-close {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.posts-window-close:hover {
  transform: scale(1.06);
  background: var(--glass-component-bg);
}

.posts-window-content {
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding: 0 48px 48px;
}

.posts-window-scroll-inner {
  min-height: 100%;
}

.posts-window-state {
  color: var(--glass-text-color);
  opacity: 0.9;
}

.posts-window-error {
  color: #ff6b6b;
}

.posts-window-article {
  color: var(--glass-text-color);
  line-height: 1.9;
  font-size: 1.04rem;
  word-break: break-word;
}

.posts-window-enter-active,
.posts-window-leave-active {
  transition: opacity 0.25s ease;
}

.posts-window-enter-active .posts-window-panel,
.posts-window-leave-active .posts-window-panel {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.posts-window-enter-from,
.posts-window-leave-to {
  opacity: 0;
}

.posts-window-enter-from .posts-window-panel,
.posts-window-leave-to .posts-window-panel {
  transform: translateY(16px);
  opacity: 0;
}

.posts-window-article:deep(h1),
.posts-window-article:deep(h2),
.posts-window-article:deep(h3),
.posts-window-article:deep(h4),
.posts-window-article:deep(h5),
.posts-window-article:deep(h6) {
  margin: 1.2em 0 0.6em;
  line-height: 1.35;
}

.posts-window-article:deep(p) {
  margin: 0.8em 0;
}

.posts-window-article:deep(ul),
.posts-window-article:deep(ol) {
  margin: 0.8em 0;
  padding-left: 1.4em;
}

.posts-window-article:deep(li) {
  margin: 0.3em 0;
}

.posts-window-article:deep(code) {
  padding: 0.15em 0.4em;
  border-radius: 6px;
  background: var(--glass-component-bg);
}

.posts-window-article:deep(pre) {
  margin: 1em 0;
  padding: 14px;
  border-radius: 12px;
  overflow-x: auto;
  background: var(--posts-window-pre-bg);
  color: var(--posts-window-code-color);
}

.posts-window-article:deep(pre code) {
  padding: 0;
  background: transparent;
  color: inherit;
}

.posts-window-article:deep(a) {
  color: var(--posts-window-link-color);
  text-decoration: underline;
}

@media (max-width: 800px) {
  .posts-window-mask {
    padding: 12px;
  }

  .posts-window-content {
    padding: 0 16px 16px;
  }
}
</style>
