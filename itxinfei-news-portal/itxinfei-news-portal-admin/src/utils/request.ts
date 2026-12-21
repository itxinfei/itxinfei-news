/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：axios 封装，统一请求/响应拦截，token 与错误处理
 */

import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import BigInt from 'json-bigint'
import { ElMessage } from 'element-plus'
import { getUser, setUser, type UserInfo } from '@/utils/store'
import { API_USERIMAGES_ADD, API_HEAD } from '@/constants/api'
import router from '@/router'
import type { ApiResponse } from '@/api/types'

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.BASE_URL,
  timeout: 10000
})

/** 是否为图片上传请求（上传与头像编辑用 multipart，其余用 json） */
function isImgUpload(config: AxiosRequestConfig): boolean {
  return (
    (config.url === API_USERIMAGES_ADD && config.method === 'post') ||
    (config.url === API_HEAD && config.method === 'patch')
  )
}

// 请求拦截：携带 token，按场景设置 Content-Type
service.interceptors.request.use(
  (config) => {
    const user = getUser()
    if (user && user.token) {
      if (!isImgUpload(config)) {
        config.headers['Content-Type'] = 'application/json'
      } else {
        config.headers['Content-Type'] = 'multipart/form-data'
      }
      config.headers['token'] = user.token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截：处理 refresh_token、登录态失效、统一错误提示
service.interceptors.response.use(
  (response) => {
    // 刷新 token：响应头带 refresh_token 时更新本地缓存
    if (response.headers && response.headers.refresh_token) {
      const user = getUser()
      if (user) {
        const updated: UserInfo = { ...user, token: response.headers.refresh_token as string }
        setUser(updated)
      }
    }
    const res = response.data
    if (res && res.code) {
      const code = Number(res.code)
      // 49-69 区间视为登录态失效，跳登录
      if (code > 49 && code < 70) {
        router.replace({ path: '/login' })
      }
    }
    return res
  },
  (error) => {
    const status = error.response ? error.response.status : ''
    const messageMap: Record<number, string> = {
      400: '请求参数错误',
      401: 'token过期或未传',
      403: '操作失败',
      404: '手机号不正确',
      500: '服务器异常',
      507: '服务器数据库异常'
    }
    const message = messageMap[status as number] || '处理异常'
    ElMessage({
      message,
      type: 'warning',
      onClose: status === 401 ? () => router.replace({ path: '/login' }) : undefined
    })
    // 终止 Promise 链，避免未处理的 rejection
    return new Promise(() => {})
  }
)

/**
 * 类型化请求函数：响应拦截器已把 response.data 解包为业务响应体，
 * 这里把 axios 的 AxiosResponse 收窄为业务 ApiResponse，供 API 层直接消费。
 */
export function request<T = ApiResponse>(config: AxiosRequestConfig): Promise<T> {
  return service(config) as unknown as Promise<T>
}

export default request
