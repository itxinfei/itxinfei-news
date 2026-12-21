/**
 * 文章详情与行为接口。对齐源项目 src/apis/article/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult, ArticleDetail, ArticleRelation } from './types'

/** 加载文章详情 */
export function loadinfo(articleId: string): Promise<ApiResult<ArticleDetail>> {
  return http.post<ArticleDetail>(getUrl('load_article_info'), { article_id: articleId })
}

/** 加载文章关系信息（点赞/收藏/关注态） */
export function loadbehavior(articleId: string, authorId: string): Promise<ApiResult<ArticleRelation>> {
  return http.postByEquipmentId<ArticleRelation>(getUrl('load_article_behavior'), {
    article_id: articleId,
    author_id: authorId,
  })
}

/** 点赞（operation=0 赞 / 1 取消） */
export function like(data: { articleId: string; operation: number }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('like_behavior'), {
    entry_id: data.articleId,
    type: 0,
    operation: data.operation,
  })
}

/** 不喜欢（type=0 不喜欢 / 1 取消） */
export function unlike(data: { articleId: string; type: number }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('unlike_behavior'), {
    article_id: data.articleId,
    type: data.type,
  })
}

/** 上报阅读行为 */
export function read(data: {
  articleId: string
  readDuration: number
  percentage: number
  loadDuration: number
}): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('read_behavior'), {
    article_id: data.articleId,
    count: 1,
    read_duration: data.readDuration,
    percentage: data.percentage,
    load_duration: data.loadDuration,
  })
}

/** 收藏（operation=0 收藏 / 1 取消） */
export function collection(data: { articleId: string; publishedTime: number; operation: number }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('collection_behavior'), {
    entry_id: data.articleId,
    published_time: data.publishedTime,
    type: 0,
    operation: data.operation,
  })
}

/** 转发 */
export function forward(data: { articleId: string }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('forward_behavior'), {
    article_id: data.articleId,
  })
}

/** 分享 */
export function share(data: { articleId: string; type: number }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('share_behavior'), {
    article_id: data.articleId,
    type: data.type,
  })
}

/** 关注作者（operation=0 关注 / 1 取消） */
export function follow(data: { articleId: string; authorId: string; operation: number }): Promise<ApiResult<unknown>> {
  return http.post<unknown>(getUrl('user_follow'), {
    author_id: data.authorId,
    operation: data.operation,
    article_id: data.articleId,
  })
}

export const articleApi = {
  loadinfo,
  loadbehavior,
  like,
  unlike,
  read,
  collection,
  forward,
  share,
  follow,
}
