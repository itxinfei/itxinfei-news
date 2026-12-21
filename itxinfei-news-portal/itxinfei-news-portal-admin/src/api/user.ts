/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户个人资料与头像接口
 */

import request from '@/utils/request'
import { API_USERPROFILE, API_HEAD } from '@/constants/api'
import type { ApiResponse } from './types'

/** 获取用户个人信息 */
export function getUserProfile(): Promise<ApiResponse> {
  return request({ url: API_USERPROFILE, method: 'get' })
}

/** 编辑用户信息 */
export function updateUserProfile(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_USERPROFILE, method: 'patch', data })
}

/** 修改用户头像 */
export function updateUserHead(data: FormData): Promise<ApiResponse> {
  return request({ url: API_HEAD, method: 'patch', data })
}
