/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：发布与素材相关接口（频道 / 素材列表 / 上传 / 发表 / 编辑 / 收藏 / 删除）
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
import type {
  ApiResult,
  ChannelItem,
  ImageItem,
  ImageListResult
} from '@/types/api'

/** 拉取全部素材图片（业务字段在响应外壳顶层） */
export function getAllImgData(
  data: Record<string, unknown>
): Promise<ImageListResult> {
  return request<ImageListResult>({
    url: API_USERIMAGES_LIST,
    method: 'post',
    params: {},
    data
  })
}

/** 上传图片素材 */
export function uploadImg(data: FormData): Promise<ApiResult<{ url: string }>> {
  return request<ApiResult<{ url: string }>>({
    url: API_USERIMAGES_ADD,
    method: 'post',
    data
  })
}

/** 拉取文章频道列表 */
export function getChannels(): Promise<ApiResult<ChannelItem[]>> {
  return request<ApiResult<ChannelItem[]>>({
    url: API_CHANNELS,
    method: 'get'
  })
}

/** 发表文章（params 为路径参数，data 为文章体） */
export function publishArticles(
  params: Record<string, unknown>,
  data: Record<string, unknown>
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_ARTICLES,
    method: 'post',
    params,
    data
  })
}

/** 编辑文章（不带 id 提交，id 走路径参数） */
export function modifyArticles(
  articleId: string | number,
  params: Record<string, unknown>,
  data: Record<string, unknown>
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_ARTICLES,
    method: 'post',
    params,
    data
  })
}

/** 删除图片素材 */
export function delImg(id: string | number): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_MODIFYIMAGE_DELETE,
    method: 'post',
    params: {},
    data: { id }
  })
}

/** 收藏或取消收藏素材 */
export function collectOrCancel(
  id: string | number,
  data: { isCollected: number }
): Promise<ApiResult<unknown>> {
  const collect = data.isCollected
  const url = collect === 0 ? API_MODIFYIMAGE_COL_CANCEL : API_MODIFYIMAGE_COL
  return request<ApiResult<unknown>>({
    url,
    method: 'post',
    params: {},
    data: { id }
  })
}

export type { ImageItem }
