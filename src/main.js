import {createApp} from 'vue'
import './assets/fonts.css'
import './assets/base.css'
import App from './App.vue'
import router from './router'
import {createPinia} from 'pinia'
import persistedState from 'pinia-plugin-persistedstate'
import { useUserStore } from './utils/store.js'

const pinia = createPinia()
pinia.use(persistedState)

const app = createApp(App)

app.use(pinia)
app.use(router)

// 必须在 app.use(pinia) 之后才能使用 useUserStore
const userStore = useUserStore()
userStore.initTheme()

app.mount('#app')
