/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：发表文章、素材图片相关接口
 */

import request from '@/utils/request'
import {
  API_USERIMAGES_LIST,
  API_USERIMAGES_ADD,
  API_CHANNELS,
  API_ARTICLES,
  API_MODIFYIMAGE_COL,
  API_MODIFYIMAGE_COL_CANCEL,
  API_MODIFYIMAGE_DELETE
} from '@/constants/api'
import type { ApiResponse } from './types'

/** 拉取全部素材图片 */
export function getAllImgData(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_USERIMAGES_LIST, method: 'post', params: {}, data })
}

/** 上传图片 */
export function uploadImg(data: FormData): Promise<ApiResponse> {
  return request({ url: API_USERIMAGES_ADD, method: 'post', data })
}

/** 拉取文章频道 */
export function getChannels(): Promise<ApiResponse> {
  return request({ url: API_CHANNELS, method: 'get' })
}

/** 发表文章（新建） */
export function publishArticles(params: Record<string, unknown>, data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_ARTICLES, method: 'post', params, data })
}

/** 编辑文章 */
export function modifyArticles(articleId: string | number, params: Record<string, unknown>, data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_ARTICLES, method: 'post', params, data })
}

/** 删除图片素材 */
export function delImg(id: string | number): Promise<ApiResponse> {
  return request({ url: API_MODIFYIMAGE_DELETE, method: 'post', params: {}, data: { id } })
}

/** 收藏或取消收藏素材 */
export function collectOrCancel(id: string | number, data: { isCollected: number }): Promise<ApiResponse> {
  const collect = data.isCollected
  const url = collect === 0 ? API_MODIFYIMAGE_COL_CANCEL : API_MODIFYIMAGE_COL
  return request({ url, method: 'post', params: {}, data: { id } })
}
