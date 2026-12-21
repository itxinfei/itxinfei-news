/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：大屏 WebSocket 授权接口
 */

import request from '@/utils/request'
import { API_WEBSOCKET_AUTH } from '@/constants/api'
import type { ApiResponse } from './types'

interface WsAuthResult {
  client_id: string
}

/** 获取 WebSocket 授权 client */
export function getAuthWs(baseURL?: string): Promise<ApiResponse<WsAuthResult>> {
  return request({
    baseURL: baseURL || import.meta.env.VITE_WS_BASEURL,
    url: API_WEBSOCKET_AUTH,
    method: 'post',
    params: {},
    data: {}
  })
}
