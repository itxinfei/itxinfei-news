/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户状态管理，替代 Vue2 的 localStorage + 事件总线方案，统一走 pinia
 */

import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getUser, setUser, clearUser, type UserInfo } from '@/utils/store'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(getUser())

  /** 更新用户信息并同步本地缓存 */
  function updateUser(value: UserInfo): void {
    userInfo.value = value
    setUser(value)
  }

  /** 从本地缓存重新拉取 */
  function refresh(): void {
    userInfo.value = getUser()
  }

  /** 清除登录态 */
  function reset(): void {
    userInfo.value = null
    clearUser()
  }

  return { userInfo, updateUser, refresh, reset }
})
