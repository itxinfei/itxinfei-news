/**
 * 认证与设备主键 store（替代源项目 src/stores/store.js 的 vuex cache）。
 *
 * token / equipmentId 的读写全部委托给 @/api/http 的 uni 存储通道，
 * store 只做响应式封装，页面通过 useAuthStore 取值。
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getToken, setToken, clearToken, getEquipmentId, setEquipmentId } from '@/api'

export const useAuthStore = defineStore('auth', () => {
  /** 当前 token，空串表示未登录 */
  const token = ref<string>(getToken())
  /** 设备主键，首次访问落默认值 */
  const equipmentId = ref<string>(getEquipmentId())

  function setTokenValue(value: string): void {
    setToken(value)
    token.value = value
  }

  function clearTokenValue(): void {
    clearToken()
    token.value = ''
  }

  function setEquipmentIdValue(value: string): void {
    setEquipmentId(value)
    equipmentId.value = value
  }

  /** 是否已登录 */
  function isLoggedIn(): boolean {
    return token.value !== ''
  }

  return {
    token,
    equipmentId,
    setToken: setTokenValue,
    clearToken: clearTokenValue,
    setEquipmentId: setEquipmentIdValue,
    getToken: () => token.value,
    getEquipmentId: () => equipmentId.value,
    isLoggedIn,
  }
})
