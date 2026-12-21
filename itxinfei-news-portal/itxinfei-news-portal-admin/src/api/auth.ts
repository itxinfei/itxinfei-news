/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户审核相关接口
 */

import request from '@/utils/request'
import { API_AUTH_LIST, API_AUTH_PASS, API_AUTH_FAIL } from '@/constants/api'
import type { ApiResponse } from './types'

/** 审核列表 */
export function findAuthList(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_AUTH_LIST, method: 'post', data })
}

/** 通过审核 */
export function authPass(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_AUTH_PASS, method: 'post', data })
}

/** 驳回审核 */
export function authFail(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_AUTH_FAIL, method: 'post', data })
}
