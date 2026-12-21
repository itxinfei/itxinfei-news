/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：本地存储封装（用户信息缓存，保留原 Vue2 工程 utils/store.js 口径）
 */
import { USER_KEY } from '@/constants/user'

/** 存储用户信息的结构 */
export interface StoredUser {
  token?: string
  name?: string
  photo?: string | null
  [key: string]: unknown
}

/** 设置存储 */
export function setStore(key: string, value: unknown): void {
  if (!key) {
    console.warn('本地存储的key不能为空')
    return
  }
  if (value) {
    const text = typeof value !== 'string' ? JSON.stringify(value) : value
    localStorage.setItem(key, text)
  }
}

/** 获取存储 */
export function getStore<T>(key: string): T | null {
  if (!key) {
    console.warn('本地存储的key不能为空')
    return null
  }
  const data = localStorage.getItem(key)
  if (data) {
    return JSON.parse(data) as T
  }
  return null
}

/** 清空存储 */
export function clearStore(key: string): void {
  if (!key) {
    console.warn('本地存储的key不能为空')
    return
  }
  localStorage.removeItem(key)
}

/** 设置用户信息（获取用户资料接口不带 token，需要将两者合并缓存） */
export function setUser(value: StoredUser): void {
  setStore(USER_KEY, value)
}

/** 获取用户信息 */
export function getUser(): StoredUser | null {
  return getStore<StoredUser>(USER_KEY)
}

/** 清除用户存储的信息 */
export function clearUser(): void {
  clearStore(USER_KEY)
}
