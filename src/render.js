import { renderToString } from 'vue/server-renderer'
import { createBlog } from './app.js'
import { routes } from './router/index.js'

export { default as posts } from 'virtual:blogbox/index'
export const pages = routes.filter(r => !r.path.includes(':')).map(r => r.path)
export async function render(url) {
  const { app, router } = createBlog()
  await router.push(url)
  await router.isReady()
  return { body: await renderToString(app), ...router.currentRoute.value.meta }
}
