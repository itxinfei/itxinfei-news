/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝相关接口
 */

import request from '@/utils/request'
import {
  API_FANS,
  API_FOLLOWER_PORTRAIT,
  API_FANS_AVATAR,
  API_CHANGE_FOLLOW_STATE,
  API_GET_FANS_STATISTIC
} from '@/constants/api'
import type { ApiResponse } from './types'

/** 获取粉丝列表 */
export function getFollowers(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_FANS, method: 'post', data })
}

/** 获取粉丝性别画像数据 */
export function getFollowersPortrait(): Promise<ApiResponse> {
  return request({ url: API_FOLLOWER_PORTRAIT, method: 'get' })
}

/** 获取粉丝头像 */
export function getFollowersAvatar(data: Record<string, unknown>): Promise<string | null> {
  return request<ApiResponse>({ url: API_FANS_AVATAR, method: 'post', data }).then((result) => {
    if (Number(result.code) === 0) {
      return result.data as string
    }
    return null
  })
}

/** 改变粉丝关注状态 */
export function changeFollowState(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_CHANGE_FOLLOW_STATE, method: 'post', data })
}

/** 粉丝统计数据 */
export function getFansStatistics(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_GET_FANS_STATISTIC, method: 'post', data })
}
