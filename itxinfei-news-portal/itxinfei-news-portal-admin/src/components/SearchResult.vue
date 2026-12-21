<template>
  <section class="result">
    <header>共找到{{ total }}条符合条件的内容</header>
    <el-table :data="list" style="width: 100%">
      <template v-for="item in fileds" :key="item.name">
        <el-table-column v-if="item.list && item.type === 'radio'" :label="item.label">
          <template #default="scope">
            <el-tag v-for="rs in item.radios" :key="rs.value" :effect="tagEffect(scope.row[item.name], rs.value)" :type="tagType(scope.row[item.name], rs.value)">
              <span v-if="matchRadio(scope.row[item.name], rs.value)">{{ rs.label }}</span>
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.list && item.name.includes('_time')" :label="item.label">
          <template #default="scope">
            <span>{{ dateFormat(scope.row[item.name]) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.list" :label="item.label" :prop="item.name" />
      </template>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button size="small" @click="operateForView(scope.row)">查看</el-button>
          <el-button
            v-if="scope.row.status === 1"
            size="small"
            type="danger"
            @click="operateForDisable(scope.row.id, 0, scope.$index)"
          >
            启用
          </el-button>
          <el-button v-else size="small" @click="operateForDisable(scope.row.id, 1, scope.$index)">锁定</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination
        layout="total, prev, pager, next"
        :current-page="listPage.currentPage"
        :page-size="pageSize"
        :total="total"
        @current-change="pageChange"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：通用列表结果表格，依据 fileds 配置渲染列，支持查看/锁定操作与分页
 */
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import DateUtil from '@/utils/date'
import { updateData } from '@/api/common'
import type { EditorField } from '@/components/CommEditor.vue'

interface RowData {
  id?: string | number
  status?: number
  [key: string]: unknown
}

const props = defineProps<{
  list: RowData[]
  fileds: EditorField[]
  pageSize: number
  total: number
  table: string
  host?: string
  changePage?: (param: { page: number }) => void
  changeStatus?: (index: number, status: number) => void
  viewData?: (item: RowData) => void
}>()

const listPage = reactive({ currentPage: 1 })

function pageChange(newPage: number): void {
  listPage.currentPage = newPage
  props.changePage?.({ page: newPage })
}

function dateFormat(time: unknown): string {
  if (time === undefined || time === null || time === '') return ''
  return DateUtil.format13(Number(time))
}

function matchRadio(value: unknown, rsValue: unknown): boolean {
  return String(value) === String(rsValue)
}

function tagEffect(value: unknown, rsValue: unknown): 'plain' | 'dark' {
  return 'plain'
}

function tagType(value: unknown, rsValue: unknown): '' | 'success' | 'warning' | 'danger' | 'info' {
  const v = String(value)
  if (v === 'false' || v === '0') return 'info'
  if (v === 'true' || v === '1') return 'success'
  if (v === '2') return 'warning'
  if (v === '3') return 'danger'
  return ''
}

async function operateForDisable(id: string | number, status: number, index: number): Promise<void> {
  const params = {
    model: 'edit',
    name: props.table,
    where: [{ filed: 'id', type: 'eq', value: id }],
    sets: [{ filed: 'status', value: status }]
  }
  const res = await updateData(params)
  if (Number(res.code) === 0) {
    props.changeStatus?.(index, status)
    ElMessage({ type: 'success', message: '操作成功！' })
  } else {
    ElMessage({ type: 'error', message: (res.error_message as string) || '操作失败' })
  }
}

function operateForView(item: RowData): void {
  props.viewData?.(item)
}
</script>

<style lang="scss" scoped>
.result {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);
  margin-top: var(--space-2);

  header {
    border-bottom: 1px dashed var(--line-strong);
    margin: 0 var(--space-1);
    padding: 0 var(--space-2);
    font-size: var(--font-base);
    line-height: var(--navbar-height);
    color: var(--text-title);
  }

  .pagination {
    text-align: center;
    margin: var(--space-5) 0;
  }
}
</style>
