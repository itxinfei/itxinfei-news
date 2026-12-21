/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝相关接口（列表 / 画像 / 头像 / 关注状态 / 统计）
 */
import request from '@/utils/request'
import {
  API_FANS,
  API_FOLLOWER_PORTRAIT,
  API_FANS_AVATAR,
  API_CHANGE_FOLLOW_STATE,
  API_GET_FANS_STATISTIC
} from '@/constants/api'
import type {
  ApiResult,
  FansListResponse,
  PortraitItem,
  StatisticsItem
} from '@/types/api'

/** 获取粉丝列表（业务字段在响应外壳顶层） */
export function getFollowers(
  data: Record<string, unknown>
): Promise<FansListResponse> {
  return request<FansListResponse>({
    url: API_FANS,
    method: 'post',
    data
  })
}

/** 获取性别 / 终端等粉丝画像统计 */
export function getFollowersPortrait(): Promise<ApiResult<PortraitItem[]>> {
  return request<ApiResult<PortraitItem[]>>({
    url: API_FOLLOWER_PORTRAIT,
    method: 'get'
  })
}

/** 获取单个粉丝头像（成功时直接返回 url 字符串） */
export async function getFollowersAvatar(
  data: Record<string, unknown>
): Promise<string | undefined> {
  const result = await request<ApiResult<string>>({
    url: API_FANS_AVATAR,
    method: 'post',
    data
  })
  if (result.code === 0) {
    return result.data
  }
  return undefined
}

/** 改变粉丝关注状态 */
export function changeFollowState(
  data: Record<string, unknown>
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_CHANGE_FOLLOW_STATE,
    method: 'post',
    data
  })
}

/** 粉丝统计数据 */
export function getFansStatistics(
  data: Record<string, unknown>
): Promise<ApiResult<StatisticsItem[]>> {
  return request<ApiResult<StatisticsItem[]>>({
    url: API_GET_FANS_STATISTIC,
    method: 'post',
    data
  })
}
