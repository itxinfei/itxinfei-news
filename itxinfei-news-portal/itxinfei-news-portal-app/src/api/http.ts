/**
 * 请求层：全端唯一出口。页面与 store 只通过 @/api 调用，不直接碰 uni.request。
 *
 * 对齐源项目 src/common/request.js 的契约：
 *  - 请求头带 token / t（时间戳）/ md（参数 MD5 签名）
 *  - 签名口径：参数键排序后拼成 k=v&k=v，整体 MD5（与后端一致）
 *  - 业务成功由调用方按返回体 code === 0 判定（后端用 0 而非 200）
 *  - postByEquipmentId / getByEquipmentId 自动把设备主键塞进 body
 *
 * BASE_URL 由 VITE_API_BASE 注入；默认空串走相对路径，H5 端靠 vite 代理转发。
 */
import CryptoJS from 'crypto-js'
import { getUrl } from '@/config'

const BASE_URL = (import.meta.env.VITE_API_BASE as string | undefined) || ''
const TOKEN_KEY = 'TOKEN_KEY'
const EQUIPMENTID_KEY = 'EQUIPMENTID_KEY'
/** 源项目首启写入的默认设备主键，迁移期保留以对齐后端既有数据 */
const DEFAULT_EQUIPMENT_ID = '8D3E8E0CF883C4E99329AF8A29300AB6'
const TIMEOUT = 15000

export class ApiError extends Error {
  code: number
  constructor(message: string, code = -1) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

/* -------------------------------------------------------------- 存储读写 */

export function getToken(): string {
  try {
    return (uni.getStorageSync(TOKEN_KEY) as string) || ''
  } catch {
    return ''
  }
}

export function setToken(token: string): void {
  uni.setStorageSync(TOKEN_KEY, token)
}

export function clearToken(): void {
  uni.removeStorageSync(TOKEN_KEY)
}

export function getEquipmentId(): string {
  try {
    let id = uni.getStorageSync(EQUIPMENTID_KEY) as string
    if (!id) {
      // 首次访问落默认设备主键，与源项目 __check 行为一致
      id = DEFAULT_EQUIPMENT_ID
      uni.setStorageSync(EQUIPMENTID_KEY, id)
    }
    return id
  } catch {
    return DEFAULT_EQUIPMENT_ID
  }
}

export function setEquipmentId(id: string): void {
  uni.setStorageSync(EQUIPMENTID_KEY, id)
}

/* ---------------------------------------------------------------- 签名 */

/** 参数键排序后拼 k=v&k=v，整体 MD5（与源项目 sign 完全一致） */
export function sign(parms: Record<string, unknown>): string {
  const arr = Object.keys(parms).sort()
  const str = arr.map((k) => `${k}=${parms[k]}`).join('&')
  return CryptoJS.MD5(str).toString()
}

/* ---------------------------------------------------------------- 请求 */

interface BackendResult<T> {
  code?: number
  msg?: string
  message?: string
  error_message?: string
  data?: T
  token?: string
}

type Method = 'GET' | 'POST'

/** 把查询参数拼到路径上，同时返回带 t 的参数对象用于签名 */
function buildQuery(path: string, parms: Record<string, unknown> | undefined): { path: string; parms: Record<string, unknown> } {
  const time = Date.now()
  const p: Record<string, unknown> = parms ? { ...parms } : {}
  p['t'] = time
  if (Object.keys(p).length > 1) {
    const qs = Object.entries(p)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
      .join('&')
    path += (path.indexOf('?') === -1 ? '?' : '&') + qs
  }
  return { path, parms: p }
}

function request<T>(method: Method, path: string, body?: unknown, parms?: Record<string, unknown>): Promise<BackendResult<T>> {
  const { path: fullPath, parms: signedParms } = buildQuery(path, parms)
  const token = getToken()
  const md = sign(signedParms)

  return new Promise<BackendResult<T>>((resolve, reject) => {
    uni.request({
      url: BASE_URL + fullPath,
      method,
      data: (body ?? undefined) as never,
      timeout: TIMEOUT,
      header: {
        'Content-Type': 'application/json; charset=UTF-8',
        token,
        t: String(signedParms['t']),
        md,
      },
      success: (res) => {
        const status = res.statusCode || 0
        const data = (res.data || {}) as BackendResult<T>
        if (status === 200) {
          resolve(data)
        } else {
          reject(new ApiError(data.error_message || data.msg || data.message || `请求失败（${status}）`, status))
        }
      },
      fail: (err) => {
        const msg = (err && (err as { errMsg?: string }).errMsg) || '网络异常，请检查服务是否可用'
        reject(new ApiError(String(msg)))
      },
    })
  })
}

export const http = {
  get: <T>(path: string, parms?: Record<string, unknown>) => request<T>('GET', path, undefined, parms),
  post: <T>(path: string, body?: unknown, parms?: Record<string, unknown>) => request<T>('POST', path, body, parms),
  /** 自动把设备主键塞进 body */
  postByEquipmentId: <T>(path: string, body: Record<string, unknown>) =>
    request<T>('POST', path, { ...body, equipment_id: getEquipmentId() }),
  /** 自动把设备主键塞进查询参数（源项目 getByEquipmentId 用 equipmentId 键名） */
  getByEquipmentId: <T>(path: string, parms?: Record<string, unknown>) =>
    request<T>('GET', path, undefined, { ...(parms || {}), equipmentId: getEquipmentId() }),
}

/** 按配置表名称发 GET（页面/api 用） */
export function getByName<T>(name: Parameters<typeof getUrl>[0]): Promise<BackendResult<T>> {
  return http.get<T>(getUrl(name))
}

/** 按配置表名称发 POST */
export function postByName<T>(name: Parameters<typeof getUrl>[0], body?: unknown): Promise<BackendResult<T>> {
  return http.post<T>(getUrl(name), body)
}

export type { BackendResult }
