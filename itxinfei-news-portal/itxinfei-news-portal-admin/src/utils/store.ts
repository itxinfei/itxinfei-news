/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：本地存储管理，用户信息缓存（含 token）
 */

import { USER_KEY } from '@/constants/user'
import emitter from '@/utils/event'

/** 用户信息结构 */
export interface UserInfo {
  id?: number | string
  name?: string
  photo?: string | null
  token?: string
  email?: string
  mobile?: string
  intro?: string
  [key: string]: unknown
}

function setStore(key: string, value: unknown): void {
  if (!key) {
    console.warn('本地存储的 key 不能为空')
    return
  }
  if (value) {
    value = typeof value !== 'string' ? JSON.stringify(value) : value
  }
  localStorage.setItem(key, value as string)
}

function getStore<T>(key: string): T | null {
  if (!key) {
    console.warn('本地存储的 key 不能为空')
    return null
  }
  const data = localStorage.getItem(key)
  if (data) {
    return JSON.parse(data) as T
  }
  return null
}

function clearStore(key: string): void {
  if (!key) {
    console.warn('本地存储的 key 不能为空')
    return
  }
  localStorage.removeItem(key)
}

/** 设置用户信息，并触发 userChange 事件 */
export function setUser(value: UserInfo): void {
  setStore(USER_KEY, value)
  emitter.emit('userChange')
}

/** 获取用户信息 */
export function getUser(): UserInfo | null {
  return getStore<UserInfo>(USER_KEY)
}

/** 清除用户存储 */
export function clearUser(): void {
  clearStore(USER_KEY)
}
