/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：Cookie 工具（侧边栏开合状态持久化）
 */
import Cookies from 'js-cookie'

// App
const sidebarStatusKey = 'sidebar_status'

export const getSidebarStatus = (): string | undefined => Cookies.get(sidebarStatusKey)

export const setSidebarStatus = (sidebarStatus: string): void => {
  Cookies.set(sidebarStatusKey, sidebarStatus)
}
