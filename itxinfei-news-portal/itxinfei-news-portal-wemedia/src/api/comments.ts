/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：评论相关接口（列表 / 开关 / 点赞 / 置顶 / 回复）
 */
import request from '@/utils/request'
import {
  API_COMMENT_LIST,
  API_CLOSECOMMENTS,
  API_ADMIRECOMMENT,
  API_CANCELADMIRECOMMENT,
  API_COMMENTS
} from '@/constants/api'
import type { ApiResult, CommentItem, CommentListResult } from '@/types/api'

/** 获取评论列表（type=a 文章评论 / type=c 评论回复，offset 为翻页游标；业务字段在响应外壳顶层） */
export function getCommentList(
  data: Record<string, unknown>
): Promise<CommentListResult> {
  return request<CommentListResult>({
    url: API_COMMENT_LIST,
    method: 'post',
    params: {},
    data
  })
}

/** 关闭或打开某个文章的评论（params 与 data 为不同类型的参数） */
export function closeOrOpenComment(
  params: Record<string, unknown>,
  data: Record<string, unknown>
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_CLOSECOMMENTS,
    method: 'put',
    params,
    data
  })
}

/** 对某条评论点赞 */
export function admireComment(data: Record<string, unknown>): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_ADMIRECOMMENT,
    method: 'post',
    data
  })
}

/** 取消点赞 */
export function cancleAdmire(target: string | number): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_CANCELADMIRECOMMENT + target,
    method: 'delete'
  })
}

/** 修改评论置顶 */
export function changeTop(
  target: string | number,
  sticky: boolean
): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: `/comments/${target}/sticky`,
    method: 'put',
    data: { sticky }
  })
}

/** 添加回复内容 */
export function addComments(data: Record<string, unknown>): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_COMMENTS,
    method: 'post',
    data
  })
}

export type { CommentItem }
