/**
 * 登录接口。对齐源项目 src/apis/login/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult, LoginParams, LoginResult } from './types'

/** 登录 */
export function login(data: LoginParams): Promise<ApiResult<LoginResult['data']>> {
  return http.postByEquipmentId<LoginResult['data']>(getUrl('user_login'), data)
}

export const loginApi = { login }
