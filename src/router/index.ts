import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Home from '@/views/Home.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: Home },
  { path: '/login', name: 'login', component: () => import('@/views/Login.vue') },
  { path: '/register', name: 'register', component: () => import('@/views/Register.vue') },
  { path: '/article/:id', name: 'article-detail', component: () => import('@/views/ArticleDetail.vue') },
  { path: '/article/edit/:id?', name: 'article-edit', component: () => import('@/views/ArticleEdit.vue') },
  { path: '/favorites', name: 'favorites', component: () => import('@/views/Favorites.vue') },
  { path: '/part', name: 'part', component: () => import('@/views/Partition.vue') },
  { path: '/tag', name: 'tag', component: () => import('@/views/Tag.vue') },
  { path: '/follow', name: 'follow', component: () => import('@/views/Follow.vue') },
  { path: '/admin', name: 'admin', component: () => import('@/views/Admin.vue') },
  { path: '/profile', name: 'profile', component: () => import('@/views/Profile.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// auth guard: require login for user-specific pages
const needAuth = new Set(['favorites', 'part', 'tag', 'follow', 'profile'])
router.beforeEach((to, _from, next) => {
  if (needAuth.has(to.name as string)) {
    const token = localStorage.getItem('token')
    if (!token) return next({ name: 'login', query: { redirect: to.fullPath } })
  }
  next()
})

export default router
