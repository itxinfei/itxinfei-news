/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：路由表（保留原 Vue2 工程全部路由路径与懒加载）
 */
import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout/index.vue'

/*
 * meta 约定：
 *   title:  菜单与面包屑展示名
 *   hidden: true 时不出现在侧边栏（默认 false）
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, left: 0 }
  },
  routes: [
    {
      path: '/login',
      component: () => import('@/views/login/index.vue'),
      meta: { hidden: true }
    },
    {
      path: '/404',
      component: () => import('@/views/404.vue'),
      meta: { hidden: true }
    },
    {
      path: '/',
      component: Layout,
      redirect: '/login', // 默认子路由跳转登录
      name: 'mainIndex',
      children: [
        {
          path: '/index',
          component: () => import('@/views/dashboard/index.vue'),
          meta: { title: '首页' }
        },
        {
          path: '/article/publish',
          component: () => import('@/views/publish/index.vue'),
          meta: { title: '发布文章' }
        },
        {
          path: '/article/list',
          component: () => import('@/views/content/index.vue'),
          meta: { title: '内容列表' }
        },
        {
          path: '/comment/list',
          component: () => import('@/views/comment/index.vue'),
          meta: { title: '评论列表' }
        },
        {
          path: '/comment/detail',
          component: () => import('@/views/comment/detail.vue'),
          meta: { title: '评论详情' }
        },
        {
          path: '/material/list',
          component: () => import('@/views/material/material.vue'),
          meta: { title: '素材管理' }
        },
        {
          path: '/material/data',
          component: () => import('@/views/content/detail.vue'),
          meta: { title: '图文数据' }
        },
        {
          path: '/fans/index',
          component: () => import('@/views/fans/index.vue'),
          meta: { title: '粉丝概况' }
        },
        {
          path: '/fans/info',
          component: () => import('@/views/fans/info.vue'),
          meta: { title: '粉丝画像' }
        },
        {
          path: '/fans/list',
          component: () => import('@/views/fans/list.vue'),
          meta: { title: '粉丝列表' }
        },
        {
          path: '/user/center',
          component: () => import('@/views/user/index.vue'),
          meta: { title: '账户信息' }
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
      meta: { hidden: true }
    }
  ]
})

export default router
