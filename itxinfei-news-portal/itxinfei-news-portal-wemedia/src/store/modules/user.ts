/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户状态 store（登录态 + 用户资料，本地缓存口径与原 Vue2 工程一致）
 */
import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getUser, clearUser, setUser, type StoredUser } from '@/utils/store'
import { loginByUsername } from '@/api/login'
import type { ApiResult, LoginResultData, UserProfile } from '@/types/api'

export const useUserStore = defineStore('user', () => {
  const cached = getUser()
  const user = ref<StoredUser>(cached ?? {})

  /** 登录：成功后把 token 与用户名写入缓存（与原 api/login.js 副作用口径一致） */
  async function login(name: string, password: string): Promise<ApiResult<LoginResultData>> {
    const result = await loginByUsername(name, password)
    if (result.code === 0 && result.data) {
      setUser({ name: result.data.user.name, photo: null, token: result.data.token })
      user.value = getUser() ?? {}
    }
    return result
  }

  /** 拉取个人资料并回写缓存（user/profile 接口不带 token，需合并缓存） */
  function applyProfile(profile: UserProfile): void {
    setUser(profile as StoredUser)
    user.value = getUser() ?? {}
  }

  /** 退出：清除本地用户缓存 */
  function logout(): void {
    clearUser()
    user.value = {}
  }

  return { user, login, applyProfile, logout }
})
