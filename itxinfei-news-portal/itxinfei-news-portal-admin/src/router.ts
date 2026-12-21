/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：路由配置，覆盖头条管理后台全部页面
 */

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'

const routes: RouteRecordRaw[] = [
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
  // 大屏：独立全屏页，不套 Layout
  {
    path: '/screen',
    component: () => import('@/views/screen/index.vue'),
    meta: { hidden: true }
  },
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页' }
      },
      // 用户管理
      {
        path: 'users/index',
        component: () => import('@/views/users/index.vue'),
        meta: { title: '用户列表' }
      },
      {
        path: 'auth/index',
        component: () => import('@/views/auth/index.vue'),
        meta: { title: '用户审核' }
      },
      // 图文管理
      {
        path: 'channel/index',
        component: () => import('@/views/channel/index.vue'),
        meta: { title: '频道管理' }
      },
      {
        path: 'content/index',
        component: () => import('@/views/content/index.vue'),
        meta: { title: '内容管理' }
      },
      {
        path: 'content/auth_crawler',
        component: () => import('@/views/content_crawler/index.vue'),
        meta: { title: '爬虫审核' }
      },
      {
        path: 'content/auth_media',
        component: () => import('@/views/content_media/index.vue'),
        meta: { title: '媒体审核' }
      },
      {
        path: 'sensitive/index',
        component: () => import('@/views/sensitive/index.vue'),
        meta: { title: '敏感词设置' }
      },
      {
        path: 'article/list',
        component: () => import('@/views/content/index.vue'),
        meta: { title: '内容管理' }
      },
      {
        path: 'article/publish',
        component: () => import('@/views/publish/index.vue'),
        meta: { title: '发表文章' }
      },
      {
        path: 'material',
        component: () => import('@/views/material/material.vue'),
        meta: { title: '素材管理' }
      },
      {
        path: 'comment/list',
        component: () => import('@/views/comment/index.vue'),
        meta: { title: '评论管理' }
      },
      {
        path: 'comment/detail',
        component: () => import('@/views/comment/detail.vue'),
        meta: { title: '评论详情' }
      },
      // 数据统计
      {
        path: 'fans/index',
        component: () => import('@/views/fans/index.vue'),
        meta: { title: '网站统计' }
      },
      {
        path: 'fans/info',
        component: () => import('@/views/fans/info.vue'),
        meta: { title: '内容统计' }
      },
      {
        path: 'fans/list',
        component: () => import('@/views/fans/list.vue'),
        meta: { title: '粉丝列表' }
      },
      // 系统管理
      {
        path: 'user/center',
        component: () => import('@/views/user/index.vue'),
        meta: { title: '账号管理' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
    meta: { hidden: true }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (_to, _from, savedPosition) => {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
  routes
})

export default router
