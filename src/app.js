import { createApp, createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createBlogRouter } from './router/index.js'

export function createBlog(hydrate = true) {
  const app = (hydrate ? createSSRApp : createApp)(App)
  const router = createBlogRouter()
  app.use(createPinia()).use(router)
  return { app, router }
}
