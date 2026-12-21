/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：通用列表加载/修改/删除接口
 */

import request from '@/utils/request'
import { API_COMMON_LIST, API_COMMON_UPDATE, API_COMMON_DELETE } from '@/constants/api'
import type { ApiResponse, ListParams, UpdateParams } from './types'

/** 通用列表加载 */
export function loadList(data: ListParams): Promise<ApiResponse> {
  return request({ url: API_COMMON_LIST, method: 'post', data })
}

/** 通用修改 */
export function updateData(data: UpdateParams): Promise<ApiResponse> {
  return request({ url: API_COMMON_UPDATE, method: 'post', data })
}

/** 通用删除 */
export function deleteData(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_COMMON_DELETE, method: 'post', data })
}
