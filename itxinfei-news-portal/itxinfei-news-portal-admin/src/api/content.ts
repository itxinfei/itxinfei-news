/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：文章内容检索/统计/删除接口
 */

import request from '@/utils/request'
import { API_ARTICLES_INFO, API_STATISTICS_NEWS, API_SEARCHARTICELS, API_ARTICLES_DELETE } from '@/constants/api'
import type { ApiResponse } from './types'

/** 获取图文统计数据 */
export function getNewsStatistics(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_STATISTICS_NEWS, method: 'post', params: {}, data })
}

/** 按 id 获取文章详情 */
export function getArticleById(articlesId: string | number): Promise<ApiResponse> {
  return request({ url: API_ARTICLES_INFO, method: 'post', params: {}, data: { id: articlesId } })
}

/** 删除文章 */
export function deleteArticles(articlesId: string | number): Promise<ApiResponse> {
  return request({ url: API_ARTICLES_DELETE, method: 'post', params: {}, data: { id: articlesId } })
}

/** 搜索文章列表 */
export function searchArticle(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_SEARCHARTICELS, method: 'post', data, params: {} })
}
