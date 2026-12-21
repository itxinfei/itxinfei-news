/**
 * 搜索接口。对齐源项目 src/apis/search/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult, AssociateWord, HotKeyword, SearchHistory } from './types'

/** 加载搜索历史 */
export function load_search_history(): Promise<ApiResult<SearchHistory[]>> {
  return http.postByEquipmentId<SearchHistory[]>(getUrl('load_search_history'), { page_size: 5 })
}

/** 删除搜索词 */
export function del_search(id: string): Promise<ApiResult<unknown>> {
  return http.postByEquipmentId<unknown>(getUrl('del_search'), { his_list: [{ id }] })
}

/** 输入联想 */
export function associate_search(searchWords: string): Promise<ApiResult<AssociateWord[]>> {
  return http.postByEquipmentId<AssociateWord[]>(getUrl('associate_search'), {
    search_words: searchWords,
    page_size: 10,
  })
}

/** 加载热词 */
export function load_hot_keywords(): Promise<ApiResult<HotKeyword[]>> {
  return http.postByEquipmentId<HotKeyword[]>(getUrl('load_hot_keywords'), { page_size: 6 })
}

export const searchApi = { load_search_history, del_search, associate_search, load_hot_keywords }
