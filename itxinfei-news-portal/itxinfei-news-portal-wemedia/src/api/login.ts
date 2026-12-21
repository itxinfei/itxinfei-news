/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：登录相关接口（认证 / 短信验证码 / 人机验证码）
 */
import request from '@/utils/request'
import { API_GETPHONECODE, API_USERAUTH, API_CAPTCHAS } from '@/constants/api'
import type { ApiResult, LoginResultData } from '@/types/api'

/** 用户名密码登录 */
export function loginByUsername(name: string, password: string): Promise<ApiResult<LoginResultData>> {
  const data = { name, password }
  return request<ApiResult<LoginResultData>>({
    url: API_USERAUTH,
    method: 'post',
    data
  })
}

/** 获取短信验证码 */
export function getMobileCode(mobile: string, params?: Record<string, unknown>): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_GETPHONECODE + mobile,
    method: 'get',
    params
  })
}

/** 获取人机验证码 */
export function getCaptchas(mobile: string): Promise<ApiResult<unknown>> {
  return request<ApiResult<unknown>>({
    url: API_CAPTCHAS + mobile,
    method: 'get'
  })
}
