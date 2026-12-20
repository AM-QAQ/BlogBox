import './assets/fonts.css'
import './assets/base.css'
import './assets/article.css'
import { createBlog } from './app.js'
import { setupWheelScroll } from './utils/scroll.js'

// Filtered lists differ from the pre-rendered default list.
const hydrate = document.querySelector('#app')?.hasChildNodes() && !location.search
const { app, router } = createBlog(hydrate)
router.isReady().then(() => {
  app.onUnmount(setupWheelScroll(router))
  app.mount('#app')
})
