/**
 * 用户中心接口。对齐源项目 src/apis/user/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult, UserCenter, UserListItem, UserProfile } from './types'

/** 用户中心统计 + 当前用户资料 */
export function center(): Promise<ApiResult<UserCenter>> {
  return http.get<UserCenter>(getUrl('user_center'))
}

/** 关注列表 */
export function follows(page: number, size: number): Promise<ApiResult<UserListItem[]>> {
  return http.get<UserListItem[]>(getUrl('user_follows'), { page, size })
}

/** 粉丝列表 */
export function fans(page: number, size: number): Promise<ApiResult<UserListItem[]>> {
  return http.get<UserListItem[]>(getUrl('user_fans'), { page, size })
}

/** 收藏文章列表 */
export function collections(page: number, size: number): Promise<ApiResult<UserListItem[]>> {
  return http.get<UserListItem[]>(getUrl('user_collections'), { page, size })
}

/** 资料编辑 */
export function profile(data: Partial<UserProfile>): Promise<ApiResult<unknown>> {
  return http.post<unknown>(getUrl('user_profile'), data)
}

export const userApi = { center, follows, fans, collections, profile }
