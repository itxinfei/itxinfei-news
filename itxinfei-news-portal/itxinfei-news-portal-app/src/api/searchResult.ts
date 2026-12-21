/**
 * 搜索结果接口。对齐源项目 src/apis/search_result/api.js。
 */
import { http } from './http'
import { getUrl } from '@/config'
import type { ApiResult } from './types'

export interface ArticleSearchParams {
  keyword: string
  pageNum: number
  tag: string
}

/** 文章搜索（后端返回原始文章对象，由页面 transfer 转视图模型） */
export function article_search(parms: ArticleSearchParams): Promise<ApiResult<Array<Record<string, unknown>>>> {
  return http.postByEquipmentId<Array<Record<string, unknown>>>(getUrl('article_search'), {
    search_words: parms.keyword,
    page_num: parms.pageNum,
    tag: parms.tag,
    page_size: 20,
  })
}

export const searchResultApi = { article_search }
