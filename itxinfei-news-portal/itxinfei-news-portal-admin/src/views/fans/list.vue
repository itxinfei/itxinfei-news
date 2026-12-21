<template>
  <div class="fans-container">
    <header>粉丝列表</header>
    <div class="tabBar">
      <router-link to="/fans/index">粉丝概况</router-link>
      <router-link to="/fans/info">粉丝画像</router-link>
      <router-link to="/fans/list" class="active">粉丝列表</router-link>
    </div>
    <List
      :fan-list="fansList"
      :total="total"
      :page-size="params.size"
      :change-page="loadFollowers"
      :follow-operate="followOperate"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 作者：心飞为你飞
 * 主页：https://gitee.com/itxinfei
 * 仓库：https://gitee.com/itxinfei/itxinfei-news
 * 描述：粉丝列表页
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import List from './components/list/List.vue'
import { getFollowers, getFollowersAvatar, changeFollowState } from '@/api/fans'

interface FanRow {
  id?: string | number
  fans_id?: string | number
  fans_name?: string
  photo?: string
  is_follow?: boolean
  [key: string]: unknown
}

const fansList = ref<FanRow[]>([])
const params = reactive({ page: 1, size: 10 })
const total = ref(0)

async function loadFollowers(newParams?: Record<string, unknown>): Promise<void> {
  const result = await getFollowers({ ...params, ...newParams })
  const datas = result.data as unknown as FanRow[]
  for (let i = 0; i < datas.length; i++) {
    const avatarRes = await getFollowersAvatar({ id: datas[i].fans_id })
    datas[i].photo = (avatarRes as unknown as string) || datas[i].photo
  }
  total.value = (result.total as number) || 0
  fansList.value = datas
}

async function followOperate(data: { fans_id: string | number; switch_state: boolean }): Promise<void> {
  const result = await changeFollowState(data)
  if (data.switch_state) {
    if (Number(result.code) === 0) {
      ElMessage({ type: 'success', message: '关注成功!' })
    } else {
      ElMessage({ type: 'error', message: (result.error_message as string) || '操作失败' })
    }
  } else {
    ElMessage({ type: 'success', message: '取消关注成功!' })
  }
  loadFollowers()
}

onMounted(() => {
  loadFollowers()
})
</script>

<style lang="scss" scoped>
.fans-container {
  background-color: var(--surface-card);
  text-align: left;
  border: 1px solid var(--line);

  header {
    color: var(--text-title);
    font-size: var(--font-base);
    height: 55px;
    line-height: 55px;
    padding: 0 var(--space-3);
    background-color: var(--surface-hover);
    border-bottom: 1px solid var(--line);
  }

  .tabBar {
    font-size: var(--font-base);
    padding: 0 var(--space-3);
    height: 55px;
    line-height: 55px;
    border-bottom: 1px dashed var(--line-strong);

    a {
      margin-right: var(--space-6);
      color: var(--text-title);

      &.active {
        color: var(--brand);
      }
    }
  }
}
</style>
