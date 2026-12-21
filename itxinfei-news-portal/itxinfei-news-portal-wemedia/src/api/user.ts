/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户资料接口（获取 / 编辑 / 头像）
 */
import request from '@/utils/request'
import { API_USERPROFILE, API_HEAD } from '@/constants/api'
import type { ApiResult, UserProfile } from '@/types/api'

/** 获取用户个人信息 */
export function getUserProfile(): Promise<ApiResult<UserProfile>> {
  return request<ApiResult<UserProfile>>({
    url: API_USERPROFILE,
    method: 'get'
  })
}

/** 编辑用户信息 */
export function updateUserProfile(
  data: Record<string, unknown>
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_USERPROFILE,
    method: 'patch',
    data
  })
}

/** 修改用户头像 */
export function updateUserHead(data: FormData): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_HEAD,
    method: 'patch',
    data
  })
}
