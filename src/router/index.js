import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/Home.vue'),
            meta: {
                title: 'BlogBox'
            }
        },
        {
            path: '/project',
            alias: ['/projects'],
            name: 'project',
            component: () => import('../views/Project.vue'),
            meta: {
                title: 'BlogBox - 项目'
            }
        },
        {
            path: '/experience',
            name: 'experience',
            component: () => import('../views/Experience.vue'),
            meta: {
                title: 'BlogBox - 经验'
            }
        },
        {
            path: '/blog',
            name: 'blog',
            component: () => import('../views/Blog.vue'),
            meta: {
                title: 'BlogBox - 博客'
            }
        },
        {
            path: '/contact',
            name: 'contact',
            component: () => import('../views/Contact.vue'),
            meta: {
                title: 'BlogBox - 联系'
            }
        },
    ],
})

// 路由守卫
router.beforeEach((to) => {
    // 设置页面标题
    if (to.meta.title) {
        document.title = to.meta.title;
    }
});

export default router
