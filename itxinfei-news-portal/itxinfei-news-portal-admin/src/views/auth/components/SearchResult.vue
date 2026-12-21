<template>
  <section class="result">
    <header>共找到{{ total }}条符合条件的内容</header>
    <el-table :data="authList" style="width: 100%">
      <el-table-column label="姓名">
        <template #default="scope">{{ scope.row.name }}</template>
      </el-table-column>
      <el-table-column label="身份证号">
        <template #default="scope">{{ scope.row.idno }}</template>
      </el-table-column>
      <el-table-column label="状态">
        <template #default="scope">
          <el-tag v-if="scope.row.status === '1'" type="warning">待审核</el-tag>
          <el-tag v-else-if="scope.row.status === '2'" type="danger">驳回审核</el-tag>
          <el-tag v-else-if="scope.row.status === '9'" type="success">审核通过</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="正面照">
        <template #default="scope">
          <img class="article-img" :src="getImage(scope.row.font_image)" alt="正面照" />
        </template>
      </el-table-column>
      <el-table-column label="背面照">
        <template #default="scope">
          <img class="article-img" :src="getImage(scope.row.back_image)" alt="背面照" />
        </template>
      </el-table-column>
      <el-table-column label="手持照">
        <template #default="scope">
          <img class="article-img" :src="getImage(scope.row.hold_image)" alt="手持照" />
        </template>
      </el-table-column>
      <el-table-column label="原因">
        <template #default="scope">{{ scope.row.reason }}</template>
      </el-table-column>
      <el-table-column label="提交时间">
        <template #default="scope">{{ dateFormat(scope.row.submited_time) }}</template>
      </el-table-column>
      <el-table-column label="操作" width="200">
        <template #default="scope">
          <el-button v-if="scope.row.status === 1" size="small" @click="operateForPass(scope.row.id)">通过</el-button>
          <el-button v-if="scope.row.status === 1" size="small" type="danger" @click="operateForFail(scope.row.id)">驳回</el-button>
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
 * 描述：审核结果表格，通过/驳回操作
 */
import { reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import DateUtil from '@/utils/date'
import defaultAvatar from '@/assets/avatar.jpg'

interface AuthRow {
  id?: string | number
  font_image?: string
  back_image?: string
  hold_image?: string
  [key: string]: unknown
}

const props = defineProps<{
  authList: AuthRow[]
  host?: string
  pageSize: number
  total: number
  changePage?: (param: { page: number }) => void
  authPass: (param: Record<string, unknown>) => void
  authFail: (param: Record<string, unknown>) => void
}>()

const listPage = reactive({ currentPage: 1 })

function getImage(path?: string): string {
  if (path) {
    return (props.host || '') + path
  }
  return defaultAvatar
}

function pageChange(newPage: number): void {
  listPage.currentPage = newPage
  props.changePage?.({ page: newPage })
}

function dateFormat(time: unknown): string {
  if (time === undefined || time === null || time === '') return ''
  return DateUtil.format13HH(Number(time))
}

function operateForPass(id?: string | number): void {
  if (id !== undefined) {
    props.authPass({ id })
  }
}

async function operateForFail(id?: string | number): Promise<void> {
  try {
    const { value } = await ElMessageBox.prompt('请输入驳回审核原因', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消'
    })
    if (id !== undefined) {
      props.authFail({ id, msg: value })
    }
  } catch {
    // 用户取消
  }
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

  .article-img {
    width: 150px;
    height: 100px;
    object-fit: cover;
    border-radius: var(--radius-sm);
  }

  .pagination {
    text-align: center;
    margin: var(--space-5) 0;
  }
}
</style>
