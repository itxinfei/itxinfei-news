/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：内容相关接口（文章列表 / 详情 / 删除 / 搜索 / 上下架 / 图文统计）
 */
import request from '@/utils/request'
import {
  API_ARTICLES_INFO,
  API_STATISTICS_NEWS,
  API_ARTICLES_UPDOWN,
  API_SEARCHARTICELS,
  API_ARTICLES_DELETE
} from '@/constants/api'
import type {
  ApiResult,
  ArticleDetail,
  ArticleListResponse,
  StatisticsItem
} from '@/types/api'

/** 获取图文统计数据 */
export function getNewsStatistics(
  data: Record<string, unknown>
): Promise<ApiResult<StatisticsItem[]>> {
  return request<ApiResult<StatisticsItem[]>>({
    url: API_STATISTICS_NEWS,
    method: 'post',
    params: {},
    data
  })
}

/** 按 id 获取文章详情 */
export function getArticleById(articlesId: string | number): Promise<ApiResult<ArticleDetail>> {
  return request<ApiResult<ArticleDetail>>({
    url: API_ARTICLES_INFO,
    method: 'post',
    params: {},
    data: { id: articlesId }
  })
}

/** 删除文章 */
export function deleteArticles(articlesId: string | number): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_ARTICLES_DELETE,
    method: 'post',
    params: {},
    data: { id: articlesId }
  })
}

/** 搜索文章（分页 + 筛选条件；业务字段在响应外壳顶层） */
export function searchArticle(
  data: Record<string, unknown>
): Promise<ArticleListResponse> {
  return request<ArticleListResponse>({
    url: API_SEARCHARTICELS,
    method: 'post',
    data,
    params: {}
  })
}

/** 文章上下架 */
export function upDownArticle(data: Record<string, unknown>): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_ARTICLES_UPDOWN,
    method: 'post',
    data,
    params: {}
  })
}
