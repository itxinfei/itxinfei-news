/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：API 通用响应类型
 */

/** 通用响应结构 */
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  total?: number
  host?: string
  error_message?: string
  errorMessage?: string
  [key: string]: unknown
}

/** 通用列表分页结果 */
export interface PageResult<T = unknown> {
  list: T[]
  total: number
}

/** 列表加载参数 */
export interface ListParams {
  name: string
  page: number
  size: number
  where?: FilterItem[]
  base?: FilterItem[]
}

/** 筛选条件项 */
export interface FilterItem {
  filed: string
  type: string
  value: unknown
}

/** 通用更新参数 */
export interface UpdateParams {
  model: string
  name: string
  where: FilterItem[]
  sets: { filed: string; value: unknown }[]
}
