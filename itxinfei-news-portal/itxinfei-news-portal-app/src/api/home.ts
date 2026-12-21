/**
 * 主页（信息流）接口。对齐源项目 src/apis/home/api.js。
 */
import { http, getEquipmentId } from './http'
import { getUrl } from '@/config'
import type { ApiResult } from './types'

/** 加载方向：0 最新 / 1 正常 / 2 更多 */
export type LoadDir = 0 | 1 | 2

export interface LoadParams {
  loaddir: LoadDir
  index: number
  tag: string
  size: number
  max_behot_time: number
  min_behot_time: number
}

/** 按方向取请求地址 */
export function getLoadUrl(dir: LoadDir): string {
  if (dir === 0) return getUrl('loadnew')
  if (dir === 2) return getUrl('loadmore')
  return getUrl('load')
}

/** 加载信息流数据（后端返回原始文章对象，由页面 transfer 转视图模型） */
export function loaddata(params: LoadParams): Promise<ApiResult<Array<Record<string, unknown>>>> {
  return http.post<Array<Record<string, unknown>>>(getLoadUrl(params.loaddir), params)
}

/** 保存展现行为：把已展示的文章 id 上报，返回已处理的 id 列表 */
export async function saveShowBehavior(params: Record<string, boolean>): Promise<Array<{ id: string }>> {
  const ids: Array<{ id: string }> = []
  for (const k of Object.keys(params)) {
    if (params[k]) ids.push({ id: k })
  }
  if (ids.length === 0) return []
  const res = await http.postByEquipmentId<unknown>(getUrl('show_behavior'), { article_ids: ids })
  // 后端回传的 data 即 ids，与源项目 d.data = ids 口径一致
  return (res.data as Array<{ id: string }>) ?? ids
}

/** 不感兴趣（上报不喜欢行为，type=0 不喜欢 / type=1 取消） */
export function unlike(data: { articleId: string; type: number }): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('unlike_behavior'), {
    article_id: data.articleId,
    type: data.type,
  })
}

export const homeApi = { loaddata, saveShowBehavior, unlike, getLoadUrl }
export { getEquipmentId }
