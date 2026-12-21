<template>
  <div>
    <SearchTool @change-param="searchAuthList" />
    <SearchResult
      :auth-list="authList"
      :host="host"
      :total="total"
      :page-size="params.size"
      :change-page="searchAuthList"
      :auth-pass="authPassRealName"
      :auth-fail="authFailRealName"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：用户实名审核，通过/驳回
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import SearchTool from './components/SearchTool.vue'
import SearchResult from './components/SearchResult.vue'
import { findAuthList, authPass, authFail } from '@/api/auth'

interface AuthRow {
  id?: string | number
  name?: string
  status?: string
  [key: string]: unknown
}

const authList = ref<AuthRow[]>([])
const host = ref('')
const total = ref(0)
const params = reactive({ page: 1, size: 10 })

async function searchAuthList(newParams?: Record<string, unknown>): Promise<void> {
  const res = await findAuthList({ ...params, ...newParams })
  if (Number(res.code) === 200) {
    authList.value = res.data as unknown as AuthRow[]
    host.value = (res.host as string) || ''
    total.value = (res.total as number) || 0
  } else {
    ElMessage({ type: 'error', message: (res.error_message as string) || '加载失败' })
  }
}

async function authPassRealName(param: Record<string, unknown>): Promise<void> {
  const res = await authPass(param)
  if (Number(res.code) === 200) {
    ElMessage({ type: 'success', message: '操作成功' })
  } else {
    ElMessage({ type: 'error', message: (res.error_message as string) || '操作失败' })
  }
  searchAuthList()
}

async function authFailRealName(param: Record<string, unknown>): Promise<void> {
  await authFail(param)
  searchAuthList()
}

onMounted(() => {
  searchAuthList()
})
</script>
