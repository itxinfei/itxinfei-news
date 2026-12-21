/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：评论相关接口
 */

import request from '@/utils/request'
import {
  API_COMMENT_LIST,
  API_CLOSECOMMENTS,
  API_ADMIRECOMMENT,
  API_CANCELADMIRECOMMENT,
  API_COMMENTS
} from '@/constants/api'
import type { ApiResponse } from './types'

/** 获取评论列表 */
export function getCommentList(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_COMMENT_LIST, method: 'post', params: {}, data })
}

/** 关闭或打开某文章的评论 */
export function closeOrOpenComment(params: Record<string, unknown>, data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_CLOSECOMMENTS, method: 'put', params, data })
}

/** 对评论点赞 */
export function admireComment(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_ADMIRECOMMENT, method: 'post', data })
}

/** 取消点赞 */
export function cancleAdmire(target: string | number): Promise<ApiResponse> {
  return request({ url: API_CANCELADMIRECOMMENT + target, method: 'delete' })
}

/** 修改置顶 */
export function changeTop(target: string | number, sticky: boolean): Promise<ApiResponse> {
  return request({ url: `/comments/${target}/sticky`, method: 'put', data: { sticky } })
}

/** 添加回复内容 */
export function addComments(data: Record<string, unknown>): Promise<ApiResponse> {
  return request({ url: API_COMMENTS, method: 'post', data })
}
