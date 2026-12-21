/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：路由守卫，NProgress 进度条 + 登录态校验
 */

import router from './router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { getUser } from '@/utils/store'
import LoadingManage from '@/utils/loading'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/screen']

router.beforeEach((to, _from, next) => {
  NProgress.start()
  LoadingManage.openLoading()

  const user = getUser()
  if (user && user.token) {
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      next()
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  LoadingManage.closeLoading()
  NProgress.done()
})
