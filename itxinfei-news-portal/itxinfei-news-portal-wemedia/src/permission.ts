/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：路由守卫（NProgress 进度条 + 全局 Loading，与原 Vue2 工程 permission.js 口径一致）
 */
import router from './router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import LoadingManage from '@/utils/loading'

NProgress.configure({ showSpinner: false })

router.beforeEach((to, _from, next) => {
  NProgress.start()
  LoadingManage.openLoading()
  next()
})

router.afterEach(() => {
  LoadingManage.closeLoading()
  NProgress.done() // finish progress bar
})
