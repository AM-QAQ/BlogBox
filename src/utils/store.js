import { defineStore } from 'pinia'
import { applyTheme } from './theme.js'

const key = 'blogbox-user-store'
const legacyKey = 'chatbox-user-store'
try {
    if (localStorage.getItem(key) === null) {
        const theme = JSON.parse(localStorage.getItem(legacyKey))?.theme
        if (theme === 'light' || theme === 'dark') {
            localStorage.setItem(key, JSON.stringify({ theme }))
            localStorage.removeItem(legacyKey)
        }
    }
} catch {
    // 存储不可用或旧数据损坏时保留默认主题
}

export const useUserStore = defineStore('user', {
    state: () => ({
        theme: 'dark' // 默认深色模式
    }),
    actions: {
        toggleTheme() {
            this.theme = this.theme === 'light' ? 'dark' : 'light'
            applyTheme(this.theme)
        },
        initTheme() {
            applyTheme(this.theme)
        }
    },
    persist: { key, pick: ['theme'] }
})
