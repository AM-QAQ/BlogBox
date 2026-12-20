import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'
import posts from 'virtual:blogbox/index'
import Home from '../views/Home.vue'
import Archives from '../views/Archives.vue'
import Project from '../views/Project.vue'
import Experience from '../views/Experience.vue'
import About from '../views/About.vue'
import Article from '../views/Article.vue'

const page = (path, title, component, section = path) => ({
  path, component, meta: { section, title: title ? title + ' · BlogBox' : 'BlogBox',
    description: 'AM 的技术博客，记录前端、后端与工程实践。' }
})
export const routes = [
  page('/', '', Home),
  page('/archives/', '归档', Archives, '/'),
  page('/tags/', '标签', Home, '/'),
  page('/search/', '搜索', Home),
  { path: '/blog/', redirect: '/' },
  { path: '/projects/', redirect: '/project/' },
  page('/project/', '项目', Project),
  page('/experience/', '经验', Experience),
  page('/about/', '关于', About),
  { path: '/contact/', redirect: { path: '/about/', hash: '#contact' } },
  ...posts.map(post => ({
    path: post.path, component: Article,
    meta: { section: '/', post, title: post.title + ' · BlogBox', description: post.summary }
  })),
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export function createBlogRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.meta.post && (to.query.giscus || ['#comments', '#giscus'].includes(to.hash))) {
        return { el: '#comments', top: 88 }
      }
      if (to.hash === '#contact' && to.path === '/about/') return { el: to.hash, top: 88 }
      if (to.hash === '#categories' && to.path === '/archives/') return { el: to.hash, top: 88 }
      if (/^#section-\d+$/.test(to.hash)) return { el: to.hash, top: 94 }
      if (!to.hash && from.hash === '#contact' && to.path === '/about/') return { top: 0 }
      if (to.path === from.path && to.query.category === from.query.category && to.query.tag === from.query.tag) return false
      return { top: 0 }
    },
  })
  router.beforeResolve(async to => {
    if (to.meta.post) to.meta.article = (await to.meta.post.load()).default
  })
  if (!import.meta.env.SSR) router.afterEach(to => {
    document.title = to.meta.title
    document.querySelector('meta[name=description]')?.setAttribute('content', to.meta.description)
  })
  return router
}
