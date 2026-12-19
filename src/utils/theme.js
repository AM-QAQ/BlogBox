import { defineStore } from 'pinia'
import { nextTick } from 'vue'

export const useTheme = defineStore('theme', {
  state: () => ({
    mode: import.meta.env.SSR ? 'light' : document.documentElement.dataset.theme,
    busy: false,
  }),
  actions: {
    async toggle(event) {
      if (this.busy) return
      const root = document.documentElement
      const target = this.mode === 'light' ? 'dark' : 'light'
      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.detail ? event.clientX : rect.left + rect.width / 2
      const y = event.detail ? event.clientY : rect.top + rect.height / 2
      const apply = () => {
        this.mode = root.dataset.theme = target
        try { localStorage.setItem('blogbox-user-store', JSON.stringify({ theme: target })) } catch {}
        return nextTick()
      }
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return apply()
      }
      this.busy = true
      try {
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
        root.style.setProperty('--origin', x + 'px ' + y + 'px')
        root.style.setProperty('--radius', radius + 'px')
        root.classList.add('switching')
        await document.startViewTransition(apply).finished
      } catch {
        await apply()
      } finally {
        root.classList.remove('switching')
        this.busy = false
      }
    },
  },
})
