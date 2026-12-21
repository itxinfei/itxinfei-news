/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：登录认证相关接口
 */

import request from '@/utils/request'
import { setUser } from '@/utils/store'
import { API_GETPHONECODE, API_USERAUTH, API_CAPTCHAS } from '@/constants/api'
import type { ApiResponse } from './types'

interface LoginResult {
  user: { name: string }
  token: string
}

/** 用户名密码登录 */
export function loginByUsername(name: string, password: string): Promise<ApiResponse<LoginResult>> {
  const data = { name, password }
  return request<ApiResponse<LoginResult>>({ url: API_USERAUTH, method: 'post', data }).then((result) => {
    if (Number(result.code) === 0) {
      const temp = result.data
      setUser({ name: temp.user.name, photo: null, token: temp.token })
    }
    return result
  })
}

/** 获取短信验证码 */
export function getMobileCode(mobile: string, params: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_GETPHONECODE + mobile, method: 'get', params })
}

/** 获取人机验证码 */
export function getCaptchas(mobile: string): Promise<ApiResponse> {
  return request({ url: API_CAPTCHAS + mobile, method: 'get' })
}
