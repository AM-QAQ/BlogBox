import './assets/fonts.css'
import './assets/base.css'
import './assets/article.css'
import { createBlog } from './app.js'

// Filtered lists differ from the pre-rendered default list.
const hydrate = document.querySelector('#app')?.hasChildNodes() && !location.search
const { app, router } = createBlog(hydrate)
router.isReady().then(() => app.mount('#app'))
