/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：通用 CRUD 列表逻辑，频道/内容/用户/敏感词等页面共用
 */

import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { loadList } from '@/api/common'
import type { ListParams } from '@/api/types'

interface RowData {
  id?: string | number
  status?: number
  [key: string]: unknown
}

export function useCrudList(tableName: string) {
  const list = ref<RowData[]>([])
  const host = ref('')
  const total = ref(0)
  const params = ref<ListParams>({
    name: tableName,
    page: 1,
    size: 10,
    where: []
  })

  /** 加载列表数据 */
  async function loadData(): Promise<void> {
    const res = await loadList({ ...params.value })
    if (Number(res.code) === 0) {
      const data = res.data as { list: RowData[]; total: number }
      list.value = data.list || []
      host.value = (res.host as string) || ''
      total.value = data.total || 0
    } else {
      ElMessage({ type: 'error', message: (res.error_message as string) || '加载失败' })
    }
  }

  /** 搜索条件变化，回到第一页 */
  function changeParam(param: RowData): void {
    params.value.page = 1
    params.value.where = [param as never]
    loadData()
  }

  /** 页码变化 */
  function changePage(param: { page: number }): void {
    params.value.page = param.page
    loadData()
  }

  /** 状态变更后局部更新，避免整页刷新 */
  function changeStatus(index: number, status: number): void {
    if (list.value[index]) {
      list.value[index].status = status
    }
  }

  /** 新增 */
  function addData(): void {
    // 由 CommEditor 的 add 方法处理，这里仅占位
  }

  /** 查看/编辑，交由 CommEditor 处理 */
  function viewData(item: RowData): void {
    // 由父组件 ref 调用 CommEditor.view
  }

  return { list, host, total, params, loadData, changeParam, changePage, changeStatus, addData, viewData }
}
