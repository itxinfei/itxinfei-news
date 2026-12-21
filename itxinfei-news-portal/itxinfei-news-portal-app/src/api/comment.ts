/**
 * 评论接口。对齐源项目 src/apis/comment/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult, Comment, Reply } from './types'

/** 评论列表（articleId 为加密串） */
export function list(articleId: string): Promise<ApiResult<Comment[]>> {
  return http.get<Comment[]>(getUrl('comment_list'), { articleId })
}

/** 发表评论 */
export function create(data: { entry_id: string; content: string }): Promise<ApiResult<unknown>> {
  return http.post<unknown>(getUrl('comment_create'), data)
}

/** 评论点赞 */
export function like(data: { id: string }): Promise<ApiResult<unknown>> {
  return http.post<unknown>(getUrl('comment_like'), data)
}

/** 发表回复 */
export function reply(data: { comment_id: string; content: string }): Promise<ApiResult<unknown>> {
  return http.post<unknown>(getUrl('comment_reply'), data)
}

/** 回复列表 */
export function replyList(commentId: string): Promise<ApiResult<Reply[]>> {
  return http.get<Reply[]>(getUrl('comment_reply_list'), { commentId })
}

export const commentApi = { list, create, like, reply, replyList }
